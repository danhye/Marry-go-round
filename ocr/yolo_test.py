"""
훈련된 모델 테스트하는 코드
"""
from ultralytics import YOLO
import os

# 1. 학습된 모델 불러오기 (v1-3 등 실제 생성된 폴더명 확인 필요)
model_path = 'runs/detect/id_model_v1-13/weights/best.pt' 
my_model = YOLO(model_path)

# 2. 테스트 이미지 폴더 경로
# 이미지들이 들어있는 폴더 경로를 지정합니다.
test_folder = './dataset3/test/images'
# test_folder = r"C:\Users\SSAFY\Downloads\sin3.jpg"

# 3. 폴더 내 모든 이미지에 대해 예측 수행
# source에 폴더 경로를 넣으면 폴더 안의 모든 이미지를 한꺼번에 처리합니다.
# save=True: 결과 이미지 저장
# save_txt=True: 검출된 좌표 결과도 txt로 저장 (나중에 OCR 연동 시 필요)
# exist_ok=True: 기존 predict 폴더가 있으면 덮어쓰거나 번호 증가 방지
results = my_model.predict(
    source=test_folder, 
    save=True, 
    conf=0.5, 
    save_txt=True,
    name='test_results',
    exist_ok=True
)

print(f"✅ 테스트 완료! 결과는 'runs/detect/test_results' 폴더에서 확인하세요.")