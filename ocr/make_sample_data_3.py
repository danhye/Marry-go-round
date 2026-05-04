"""
가상의 신분증 이미지 생성 코드
"""
import os
import random
import string
import requests
from io import BytesIO
from PIL import Image, ImageDraw, ImageFont

# 1. 설정 및 경로
TEMPLATE_PATH = "template.png"  # id_46.jpg를 template.png로 사용한다고 가정
SAVE_DIR = "./dataset4/train"
os.makedirs(f"{SAVE_DIR}/images", exist_ok=True)
os.makedirs(f"{SAVE_DIR}/labels", exist_ok=True)

# 폰트 설정 (시스템에 설치된 폰트명으로 수정 필요)
# HWP 지침에 따라 윤고딕 또는 유사한 고딕체 사용 권장
FONT_PATH = "NanumGothicBold.ttf" 

# 사람 얼굴 이미지 랜덤하게 가져오기
def get_random_face():
    url = "https://thispersondoesnotexist.com/"
    headers = {'User-Agent' : 'Mozilla/5.0'}  # 접속 차단 방지?
    
    try : 
        response = requests.get(url, headers=headers, timeout=5)
        return Image.open(BytesIO(response.content))
    except:
        # 실패 시 빈 흰색 이미지 반환 (예외 처리)
        return Image.new('RGB', (100, 100), color='white')

def generate_id_data(count=100, img_type=""):
    # 신분증 이미지의 해상도에 맞춰 설정 (사용자 이미지 id_46.jpg 기준)
    W, H = 661, 417 
    
    for i in range(count):
        img = Image.open(TEMPLATE_PATH).convert("RGB")
        draw = ImageDraw.Draw(img)
        
        # --- 가짜 데이터 생성 ---
        name = "".join(random.choice("김이박최정강조윤장임") for _ in range(3))
        # 주민번호: YYMMDD-abcdefg
        id_num = f"{random.randint(70, 99):02d}{random.randint(1, 12):02d}{random.randint(1, 28):02d}-" \
                 f"{random.randint(1, 4)}{random.randint(100000, 999999)}"
        address_head = f"서울특별시 {random.choice(['강남구', '서초구', '송파구'])}"
        address_list = [
            # f"{address_head} {random.choice(['본동', '중앙로'])} {random.randint(1, 100)}",
            f"{address_head} {random.choice(['본동', '중앙로'])}\n{random.randint(1, 100)}번지 {random.choice(['행복아파트', '빌라'])} 101호", # 2줄
            f"{address_head} {random.choice(['본동', '중앙로'])}\n{random.randint(1, 100)}번지 {random.choice(['행복아파트', '빌라'])} 101호\n({address_head})",
        ]
        address = random.choice(address_list)
        # --- 항목별 폰트 크기 및 위치 (id_46.jpg 레이아웃 반영) ---
        # 1. 이름 (윤고딕 15pt 대응)
        # f_name = ImageFont.truetype(FONT_PATH, 35)
        # pos_name = (145, 85) # 이미지 내 '윤장김' 위치 기반
        
        # 2. 주민등록번호 (윤고딕 8pt 대응)
        # f_info = ImageFont.truetype(FONT_PATH, 25)
        # pos_id = (145, 140) 
        
        # 3. 주소
        # pos_addr = (145, 185)

        # items = [
        #     {"label": 0, "text": name, "pos": pos_name, "font": f_name},
        #     {"label": 1, "text": id_num, "pos": pos_id, "font": f_info},
        #     {"label": 2, "text": address, "pos": pos_addr, "font": f_info}
        # ]
        
        # 4. 발행처
        issue_date = f"20{random.randint(15, 25)}. {random.randint(1, 12)}. {random.randint(1, 28)}."
        issuer = address_head + "청장"


        # 데이터 위치 설정
        # --- 폰트 및 위치 설정 (image_4bc1de.jpg 레이아웃 기반) ---
        f_name = ImageFont.truetype(FONT_PATH, 32)
        f_rrn = ImageFont.truetype(FONT_PATH, 28)
        f_addr = ImageFont.truetype(FONT_PATH, 22)
        f_date = ImageFont.truetype(FONT_PATH, 18)
        f_issuer = ImageFont.truetype(FONT_PATH, 22)

        # 항목별 좌표 (x, y)

        items = [
            {"label": 0, "text": f"{name} ({name})", "pos": (200, 150), "font": f_name, "align" : "center"}, # 성명
            {"label": 1, "text": id_num, "pos": (200, 200), "font": f_rrn, "align" : "center"},  # 주민번호
            {"label": 2, "text": address, "pos": (200, 250), "font": f_addr, "align" : "center"},  # 주소
            {"label": 3, "text": issue_date, "pos": (450, 350), "font": f_date, "align" : "right"}, # 발급일자
            {"label": 4, "text": issuer, "pos": (450, 380), "font": f_issuer, "align" : "right"}  # 발급처
        ]

        # 사진
        face_img = get_random_face()

        photo_w, photo_h = 210, 260
        photo_pos = (395, 45)

        face_img = face_img.resize((photo_w, photo_h))
        img.paste(face_img, photo_pos)

        # YOLO 라벨링
        pcx = (photo_pos[0] + photo_w/2) / W
        pcy = (photo_pos[1] + photo_h/2) / H
        pnw = photo_w / W
        pnh = photo_h / H

        # 이미지 만들기
        label_results = [f"5 {pcx} {pcy} {pnw} {pnh}"]  # 사진 라벨 먼저 추가
        # for item in items:
        #     # 텍스트 그리기
        #     if item.get("align") == "center":
        #         draw.text(item["pos"], item["text"], fill=(30, 30, 30), font=item["font"], anchor="ms")
        #     else:
        #         draw.text(item["pos"], item["text"], fill=(30, 30, 30), font=item["font"], anchor="rs")
            
        #     # YOLO 라벨링 계산
        #     if item.get("align") == "center":
        #         bbox = draw.textbbox(item["pos"], item["text"], font=item["font"], anchor="ms")
        #     else:
        #         bbox = draw.textbbox(item["pos"], item["text"], font=item["font"], anchor="rs")
        #     tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
            
        #     xc = (item["pos"][0] + tw/2) / W
        #     yc = (item["pos"][1] + th/2) / H
        #     nw = tw / W
        #     nh = th / H
        #     label_results.append(f"{item['label']} {xc} {yc} {nw} {nh}")

        for item in items:
            # 1. 텍스트 그리기 (기존 방식 유지)
            align_anchor = "ms" if item.get("align") == "center" else "rs"
            # draw.text(item["pos"], item["text"], fill=(30, 30, 30), font=item["font"], anchor=align_anchor)
            draw.text(item["pos"], item["text"], font=item["font"], anchor=align_anchor, spacing=4, fill=(30, 30, 30))
            
            # 2. 실제 그려진 텍스트의 절대 좌표 구하기 (가장 중요!)
            # bbox = (left, top, right, bottom)
            # 실제 그려진 텍스트의 절대 좌표 구하기
            bbox = draw.textbbox(item["pos"], item["text"], font=item["font"], anchor=align_anchor)
            
            # # 발행처 근처에 가짜 직인 그리기 예시
            # if item["label"] == 4: # 발행처일 때
            #     # 글자 근처에 반투명한 빨간 원 추가
            #     stamp_pos = (item["pos"][0] + 50, item["pos"][1] - 10, 
            #                 item["pos"][0] + 80, item["pos"][1] + 20)
            #     draw.ellipse(stamp_pos, outline=(255, 0, 0, 150), width=2)

            # 패딩 추가 (박스를 상하좌우로 3픽셀씩 키움)
            pad = 3
            y_offset = 10
            left = max(0, bbox[0] - pad)
            top = max(0, bbox[1] - pad * 3 - y_offset)
            right = min(W, bbox[2] + pad)
            bottom = min(H, bbox[3] + pad)
            
            tw = right - left
            th = bottom - top
            
            # YOLO 형식 변환 (박스의 실제 중심점 계산)
            xc = (left + right) / 2 / W
            yc = (top + bottom) / 2 / H
            nw = tw / W
            nh = th / H
            
            label_results.append(f"{item['label']} {xc} {yc} {nw} {nh}")

        # 저장
        fn = f"id_fake_{i:03d}"
        img.save(f"{SAVE_DIR}/images/tem1{img_type}_{fn}.jpg")
        with open(f"{SAVE_DIR}/labels/tem1{img_type}_{fn}.txt", "w") as f:
            f.write("\n".join(label_results))

    print(f"{count}개의 복합 데이터 생성 완료 (이름, 주민번호, 주소)")

# 실행
# generate_id_data(500)
generate_id_data(250)

# 테스트 데이터 만들기
SAVE_DIR = "./dataset4/test"
os.makedirs(f"{SAVE_DIR}/images", exist_ok=True)
os.makedirs(f"{SAVE_DIR}/labels", exist_ok=True)

generate_id_data(100, "_test")