import os
import random
from PIL import Image, ImageDraw, ImageFont

# 1. 설정
TEMPLATE_PATH = "template.png"
SAVE_DIR = "./dataset/train"
os.makedirs(f"{SAVE_DIR}/images", exist_ok=True)
os.makedirs(f"{SAVE_DIR}/labels", exist_ok=True)

def generate_synthetic_id(count=100):
    W, H = 860, 540 # 신분증 표준 크기
    
    for i in range(count):
        img = Image.open(TEMPLATE_PATH).convert("RGB")
        draw = ImageDraw.Draw(img)
        
        # 가짜 이름 및 주소 생성
        name = "".join(random.choice("김이박최정강조윤장임") for _ in range(3))
        
        # 폰트 설정 (경로 주의!)
        try:
            font = ImageFont.truetype("NanumGothic.ttf", 40)
        except:
            font = ImageFont.load_default()
            
        # 이름 위치 합성
        nx, ny = 160, 110
        draw.text((nx, ny), name, fill="black", font=font)
        
        # --- YOLO 라벨 계산 ---
        bbox = draw.textbbox((nx, ny), name, font=font)
        tw, th = bbox[2]-bbox[0], bbox[3]-bbox[1]
        
        xc, yc = (nx + tw/2)/W, (ny + th/2)/H
        nw, nh = tw/W, th/H
        
        # 저장
        fn = f"id_fake_{i:03d}"
        img.save(f"{SAVE_DIR}/images/id_{fn}.jpg")
        with open(f"{SAVE_DIR}/labels/id_{fn}.txt", "w") as f:
            f.write(f"0 {xc} {yc} {nw} {nh}\n")


def generate_data(count):
    font = ImageFont.truetype("NanumGothic.ttf", 25)
    
    for i in range(count):
        img = Image.open(TEMPLATE_PATH).convert("RGB")
        w, h = img.size
        draw = ImageDraw.Draw(img)
        
        # 가짜 데이터 생성
        name_text = "".join(random.choice("김이박최정강조윤장임") for _ in range(3))
        
        # 글자를 그릴 좌표 (약간의 랜덤 오차 추가)
        name_x, name_y = (150 + random.randint(-5, 5), 100 + random.randint(-5, 5))
        
        # 텍스트 그리기
        draw.text((name_x, name_y), name_text, fill=(30, 30, 30), font=font)
        
        # --- YOLO 라벨링 계산 (정규화: 0~1 사이 값) ---
        # 텍스트 크기 계산 (Pillow 버전에 따라 getbbox 사용)
        bbox = draw.textbbox((name_x, name_y), name_text, font=font)
        tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
        
        x_center = (name_x + tw/2) / w
        y_center = (name_y + th/2) / h
        norm_w = tw / w
        norm_h = th / h
        
        # 2. 이미지 및 라벨 저장
        img.save(f"{SAVE_DIR}/images/id_{i}.jpg")
        with open(f"{SAVE_DIR}/labels/id_{i}.txt", "w") as f:
            # Class 0을 'name'으로 가정
            f.write(f"0 {x_center} {y_center} {norm_w} {norm_h}\n")


# 실행: 100장 생성
generate_synthetic_id(100)