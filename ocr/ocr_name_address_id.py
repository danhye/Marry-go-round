"""
name, address, id를 바탕으로 OCR 진행
주민등록번호(id)는 -뒤 1자리까지만 추출
추출 결과 csv 파일로 저장
"""

import os
import cv2
import csv
import re
import numpy as np
from paddleocr import PaddleOCR
import gc

# 1. 모델 로드 (CPU 모드)
ocr = PaddleOCR(lang='korean', use_gpu=False, show_log=False)

def get_base_name(filename):
    """파일명에서 마지막 _숫자 부분을 제거하여 공통 키(Key)를 추출"""
    # 확장자 제거 후 마지막 '_'와 숫자가 결합된 패턴을 제거
    name_without_ext = os.path.splitext(filename)[0]
    base = re.sub(r'_\d+$', '', name_without_ext)
    return base

def mask_id_number(text):
    """주민번호 뒷자리 마스킹"""
    if '-' in text:
        parts = text.split('-')
        prefix = parts[0]
        suffix = parts[1]
        if len(suffix) > 0:
            return f"{prefix}-{suffix[0]}{'*' * (len(suffix) - 1)}"
    return text

def process_ocr():
    input_root = './cropped_results'
    target_folders = ['name', 'address', 'id_number']
    
    # [수정] 모든 파일을 그룹화하여 저장할 딕셔너리
    # { '공통파일명': {'name': '경로', 'address': '경로', 'id_number': '경로'} }
    file_groups = {}

    for folder in target_folders:
        folder_path = os.path.join(input_root, folder)
        if os.path.exists(folder_path):
            files = [f for f in os.listdir(folder_path) if f.lower().endswith(('.jpg', '.jpeg', '.png'))]
            for f in files:
                base_key = get_base_name(f)
                if base_key not in file_groups:
                    file_groups[base_key] = {}
                file_groups[base_key][folder] = os.path.join(folder_path, f)

    if not file_groups:
        print("❌ 매칭할 파일을 찾지 못했습니다.")
        return

    csv_file = 'ocr_grouped_results.csv'
    with open(csv_file, mode='w', encoding='utf-8-sig', newline='') as f:
        writer = csv.writer(f)
        writer.writerow(['GroupID', 'Name', 'Address', 'ID_Number'])

        print(f"🚀 총 {len(file_groups)}세트의 그룹을 처리합니다.")
        print("="*90)

        for base_key in sorted(file_groups.keys()):
            row_data = [base_key]
            print(f"📄 [Group Processing]: {base_key}")
            
            group_info = file_groups[base_key]
            for folder in target_folders:
                img_path = group_info.get(folder)
                
                if img_path and os.path.exists(img_path):
                    result = ocr.ocr(img_path, cls=False)
                    detected_text = ""
                    
                    if result and result[0]:
                        detected_text = " ".join([line[1][0] for line in result[0]])
                        if folder == 'id_number':
                            detected_text = mask_id_number(detected_text)
                    
                    print(f"   ㄴ 📂 {folder:<10}: {detected_text}")
                    row_data.append(detected_text)
                else:
                    print(f"   ㄴ 📂 {folder:<10}: [Missing]")
                    row_data.append("")

            writer.writerow(row_data)
            print("-" * 90)
            gc.collect()

    print(f"\n✨ 작업 완료! CSV 확인: {csv_file}")

if __name__ == "__main__":
    process_ocr()