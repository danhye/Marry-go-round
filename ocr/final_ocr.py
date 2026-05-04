"""
최종적인 신분증 인식 파이프라인
"""

import os
import cv2
import re
import numpy as np
import torch
import paddle
from PIL import Image
from ultralytics import YOLO
from paddleocr import PaddleOCR
import gc

# --- [1. GPU/CPU 및 AnalysisConfig 패치] ---
if paddle.is_compiled_with_cuda():
    try:
        from paddle.base.libpaddle import AnalysisConfig
        if not hasattr(AnalysisConfig, 'set_optimization_level'):
            AnalysisConfig.set_optimization_level = lambda self, level: None
    except ImportError:
        pass

# --- [2. 모델 초기화] ---
# YOLO 모델 로드
ID_MODEL_PATH = 'runs/detect/id_model_v1-13/weights/best.pt'
yolo_model = YOLO(ID_MODEL_PATH)

# PaddleOCR 로드 (안정성을 위해 use_gpu=False 권장, 가능하면 True 변경 가능)
ocr_engine = PaddleOCR(lang='korean', use_gpu=False, show_log=False)

def mask_id_number(text):
    """주민번호 뒷자리 마스킹 로직: - 뒤의 첫 글자만 남기고 마스킹"""
    if '-' in text:
        parts = text.split('-')
        prefix = parts[0]
        suffix = parts[1]
        if len(suffix) > 0:
            return f"{prefix}-{suffix[0]}{'*' * (len(suffix) - 1)}"
    return text

def clean_name(text):
    # 1. 한글(가-힣)만 추출하여 리스트로 만듦
    # 이렇게 하면 괄호, 한자, 숫자, 공백이 모두 걸러집니다.
    hangul_parts = re.findall(r'[가-힣]+', text)
    
    # 2. 추출된 한글 조각들을 다시 합침
    cleaned = "".join(hangul_parts)
    
    return cleaned

def run_pipeline(source_path):
    # 1. YOLO 예측 (신분증 내 영역 검출)
    # imgsz는 모델 학습 환경에 맞춰 조절 (예: 1024)
    results = yolo_model.predict(source=source_path, conf=0.5, imgsz=1024, verbose=False)
    
    final_outputs = []

    for r in results:
        # 원본 이미지 불러오기 (OpenCV 형식)
        original_img = cv2.imread(r.path)
        if original_img is None: continue
        
        img_info = {
            "file_name": os.path.basename(r.path),
            "name": "",
            "address": "",
            "id_number": ""
        }

        # 검출된 박스들을 클래스별로 순회
        for box in r.boxes:
            cls_id = int(box.cls[0])
            cls_name = yolo_model.names[cls_id] # 'name', 'address', 'id_number'
            
            if cls_name not in ['name', 'address', 'id_number']:
                continue

            # 좌표 추출 및 약간의 여백(Padding) 추가
            xyxy = box.xyxy[0].tolist()
            x1, y1, x2, y2 = map(int, xyxy)
            
            # 크롭 (여백을 주고 싶다면 여기서 좌표 가감)
            # 주민번호의 경우 원본 코드에서 뒷부분을 가렸으나, 
            # OCR 인식 후 텍스트를 수정하는 것이 더 정확하므로 생이미지로 인식 진행
            cropped_part = original_img[y1:y2, x1:x2]

            if cropped_part.size == 0: continue

            # 2. PaddleOCR 실행 (메모리 상의 이미지를 직접 전달)
            ocr_result = ocr_engine.ocr(cropped_part, cls=False)

            if ocr_result and ocr_result[0]:
                # 인식된 모든 텍스트 결합
                text = " ".join([line[1][0] for line in ocr_result[0]])
                
                # 주민번호인 경우 마스킹 처리
                if cls_name == 'id_number':
                    text = mask_id_number(text)
                if cls_name == 'name':
                    text = clean_name(text)
                
                img_info[cls_name] = text

        final_outputs.append(img_info)
        gc.collect()

    return final_outputs

# --- [3. 메인 실행] ---
if __name__ == "__main__":
    # 테스트 파일 혹은 폴더 경로
    test_target = r"C:\Users\SSAFY\Downloads\sin3.jpg" 
    
    print("🚀 파이프라인 가동 중...")
    results_list = run_pipeline(test_target)

    print("\n" + "="*50)
    print("📋 최종 추출 결과 (Dictionary List)")
    print("="*50)
    
    for item in results_list:
        print(item)
    
    # 필요 시 여기서 JSON 저장이나 DB 연동을 수행할 수 있습니다.