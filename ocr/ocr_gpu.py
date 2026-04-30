from paddleocr import PaddleOCR
import os
import paddle

# 현재 GPU 사용 가능한지 확인 (터미널 출력으로 확인용)
print(f"✅ GPU 사용 가능 여부: {paddle.is_compiled_with_cuda()}")

# 1. OCR 모델 로드 (GPU 설정)
ocr = PaddleOCR(
    use_angle_cls=True, 
    lang="korean",
    use_gpu=True,            # GPU 사용 활성화
    gpu_id=0,                # 기본 GPU ID
    enable_mkldnn=False,     # CPU 가속 에러 방지용 (GPU 모드에서도 영향 줄 수 있음)
    rec_batch_num=64         # GPU 사용 시 배치 사이즈를 키워 속도 향상 가능
)

cropped_root = './cropped_results'

for cls_name in os.listdir(cropped_root):
    cls_path = os.path.join(cropped_root, cls_name)
    if not os.path.isdir(cls_path): continue
        
    print(f"\n--- [{cls_name.upper()}] GPU 인식 시작 ---")
    
    for img_file in os.listdir(cls_path):
        img_full_path = os.path.join(cls_path, img_file)
        
        try:
            # predict 결과 처리
            result_gen = ocr.predict(img_full_path)
            result = list(result_gen) 
            
            if result and result[0]:
                full_text = ""
                for line in result[0]:
                    text = line[1][0]
                    confidence = line[1][1]
                    full_text += text + " "
                
                print(f"파일명: {img_file} | 인식결과: {full_text.strip()} (신뢰도: {confidence:.2f})")
            else:
                print(f"파일명: {img_file} | 인식 실패")
        except Exception as e:
            print(f"파일명: {img_file} | 에러 발생: {e}")