"""
가상의 데이터를 바탕으로 YOLO 학습 진행
"""
from ultralytics import YOLO
# SAVE_DIR = "./model"
# os.makedirs(f"{SAVE_DIR}/yolo", exist_ok=True)

if __name__ == '__main__':

    # 1. 모델 로드 (가장 가벼운 n 모델 추천)
    model = YOLO('yolov8n.pt') 

    # 2. 학습 실행
    results = model.train(
        data='data.yaml', 
        epochs=100,        # 100번 반복 학습
        imgsz=1024,         # 이미지 크기(해상도 업그레이드) (640)
        device=0,          # GPU 0번 사용
        batch=8,          # 한 번에 학습할 양 (16)
        name='id_model_v1',  # name=f'{SAVE_DIR}/yolo/id_model_v1' # 결과 저장 폴더명
        augment=True,      # 데이터 증강 강화
        hsv_v=0.6,     # 밝기를 60% 범위 내에서 랜덤하게 조절 (빛 반사 대응)
        hsv_s=0.8,     # 채도를 높여 색감 노이즈 대응
        degrees=2.0    # 아주 미세하게 회전시켜 실제 각도 대응
    )

    print("성공")