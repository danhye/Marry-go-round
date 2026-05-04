"""
신분증 이미지를 인식된 객체를 바탕으로 자르는 코드
"""
import os
from PIL import Image, ImageDraw
from ultralytics import YOLO

# 1. 설정
model_path = 'runs/detect/id_model_v1-13/weights/best.pt'
test_folder = './dataset3/test/images'
# test_folder = r"C:\Users\SSAFY\Downloads\sin3.jpg"
save_root = './cropped_results' # 자른 이미지가 저장될 루트 폴더
os.makedirs(save_root, exist_ok=True)

# 2. 모델 로드
model = YOLO(model_path)

# 3. 예측 수행
results = model.predict(source=test_folder, conf=0.5, imgsz=1024)

# 4. 이미지별로 순회하며 자르기
for r in results:
    # 원본 이미지 경로에서 파일명 추출
    img_path = r.path
    img_name = os.path.splitext(os.path.basename(img_path))[0]
    
    # PIL로 원본 이미지 열기
    img = Image.open(img_path)
    W, H = img.size

    for i, box in enumerate(r.boxes):
        # 클래스 정보 및 좌표(xyxy) 가져오기
        cls_id = int(box.cls[0])
        cls_name = model.names[cls_id] # 클래스 이름 (name, address 등)
        xyxy = box.xyxy[0].tolist() # [x1, y1, x2, y2]
        
        # --- 여백(Padding) 추가 로직 ---
        # 이미 상하 여백은 라벨링 때 주셨으므로, 
        # 여기서는 OCR을 위해 아주 살짝(예: 3~5px)만 더 줍니다.
        pad = 5 
        
        x1 = max(0, xyxy[0] - pad)        # 왼쪽으로 확장
        y1 = max(0, xyxy[1])        # 위쪽으로 확장
        x2 = min(W, xyxy[2] + pad)        # 오른쪽으로 확장
        y2 = min(H, xyxy[3])        # 아래쪽으로 확장
        
        # --- 이미지 자르기 ---
        cropped_img = img.crop((x1, y1, x2, y2))
        
        if cls_name == 'id_number': # 혹은 설정한 클래스 이름 확인
            draw_crop = ImageDraw.Draw(cropped_img)
            cw, ch = cropped_img.size
            
            # 성별 숫자를 제외한 나머지 뒷자리를 가리기 위해
            # 가로 길이의 약 55% 지점부터 끝까지 검은 박스를 칩니다.
            # (하이픈 '-' 뒤의 첫 번째 숫자까지 보여주고 싶다면 60% 정도로 조절)
            mask_start_x = cw * 0.50 
            draw_crop.rectangle([mask_start_x, 0, cw, ch], fill="black", outline="black")


        # 저장 폴더 구성 (예: ./cropped_results/address/)
        save_dir = os.path.join(save_root, cls_name)
        os.makedirs(save_dir, exist_ok=True)
        
        # 파일명 저장 (이미지명_인덱스.jpg)
        save_path = os.path.join(save_dir, f"{img_name}_{i}.jpg")
        cropped_img.save(save_path)

print(f"✅ 모든 이미지 크롭 완료! '{save_root}' 폴더를 확인하세요.")