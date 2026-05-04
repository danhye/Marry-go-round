import cv2
import os
import numpy as np
from paddleocr import PaddleOCR

# 1. OCR 모델 초기화 (터미널에서 성공했던 CPU 모드 설정)
# lang='korean'으로 설정하여 한글 인식을 활성화합니다.
ocr = PaddleOCR(lang='korean', show_log=False)

def deidentify_image(img_path, save_path):
    # 이미지 읽기
    image = cv2.imread(img_path)
    if image is None:
        return

    # 2. OCR 실행 (좌표와 텍스트 추출)
    results = ocr.ocr(img_path, cls=False)

    if not results or not results[0]:
        print(f"[-] 인식 결과 없음: {os.path.basename(img_path)}")
        return

    # 3. 인식된 각 라인을 돌며 마스킹 처리
    for line in results[0]:
        box = line[0]      # 네 꼭짓점 좌표 [[x1,y1], [x2,y2], [x3,y3], [x4,y4]]
        text = line[1][0]   # 인식된 글자
        conf = line[1][1]   # 신뢰도
        
        print(f"    > 인식: {text} ({conf:.2f})")

        # 좌표를 정수형 넘파이 배열로 변환 (OpenCV 사용 목적)
        # 모든 좌표를 감싸는 최소 사각형 계산
        pts = np.array(box, np.int32)
        x_min, y_min = np.min(pts, axis=0)
        x_max, y_max = np.max(pts, axis=0)

        # 4. 비식별화 실행 (검은색 사각형으로 채우기)
        # (0, 0, 0)은 검은색, -1은 내부를 가득 채운다는 뜻입니다.
        cv2.rectangle(image, (x_min, y_min), (x_max, y_max), (0, 0, 0), -1)

    # 5. 마스킹된 이미지 저장
    cv2.imwrite(save_path, image)
    print(f"[+] 마스킹 완료 및 저장: {save_path}")

# --- 메인 실행부 ---
input_root = './cropped_results'
output_root = './masked_results'

# 결과 저장 폴더 생성
if not os.path.exists(output_root):
    os.makedirs(output_root)

print("🚀 비식별화 프로세스 시작...")

for cls_name in ['name', 'address', 'id_number']: # 처리할 클래스 폴더들
    cls_path = os.path.join(input_root, cls_name)
    out_cls_path = os.path.join(output_root, cls_name)
    
    if not os.path.exists(cls_path): continue
    if not os.path.exists(out_cls_path): os.makedirs(out_cls_path)

    print(f"\n--- [{cls_name.upper()}] 폴더 처리 중 ---")
    
    for img_name in os.listdir(cls_path):
        if img_name.lower().endswith(('.jpg', '.jpeg', '.png')):
            full_input_path = os.path.join(cls_path, img_name)
            full_output_path = os.path.join(out_cls_path, img_name)
            
            deidentify_image(full_input_path, full_output_path)

print("\n✨ 모든 작업이 완료되었습니다!")