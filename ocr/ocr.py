import torch
import os
import paddle
import gc

# --- [패치: 모든 버전 대응용] ---
try:
    # 1. 가장 흔한 위치 시도
    from paddle.inference import Config as AnalysisConfig
except ImportError:
    try:
        # 2. 구버전 위치 시도
        from paddle.base.libpaddle import AnalysisConfig
    except ImportError:
        # 3. 그것도 안 되면 더 상위에서 시도
        try:
            from paddle.fluid.core import AnalysisConfig
        except ImportError:
            # 4. 정말 위치를 모르겠으면 가짜 클래스 생성 (에러 방지)
            class AnalysisConfig: pass

# 에러가 발생하는 함수를 강제로 생성 (있든 없든 덮어씌움)
if not hasattr(AnalysisConfig, 'set_optimization_level'):
    AnalysisConfig.set_optimization_level = lambda self, level: None
    print("✅ 최적화 함수 패치 완료")
# ------------------------------

from paddleocr import PaddleOCR

# CPU 모드로 확실하게 설정
ocr = PaddleOCR(
    lang='korean',
    # use_gpu=False,          # CPU 사용
    enable_mkldnn=False,    # 에러 방지
    use_angle_cls=True,
    # show_log=False          # 깔끔한 출력을 위해 로그 끔
)

print("🚀 PaddleOCR 로드 성공! 인식을 시작합니다.")

cropped_root = './cropped_results'

if os.path.exists(cropped_root):
    for cls_name in os.listdir(cropped_root):
        cls_path = os.path.join(cropped_root, cls_name)
        if not os.path.isdir(cls_path): continue
            
        print(f"\n--- [{cls_name.upper()}] 인식 중 ---")
        
        for img_file in os.listdir(cls_path):
            img_full_path = os.path.join(cls_path, img_file)
            
            try:
                # 결과 추출
                result = ocr.ocr(img_full_path, cls=True)
                
                if result and result[0]:
                    full_text = " ".join([line[1][0] for line in result[0]])
                    conf = result[0][0][1][1] # 첫 줄의 신뢰도
                    print(f"[{img_file}] : {full_text} (신뢰도: {conf:.2f})")
                else:
                    print(f"[{img_file}] : 인식 결과 없음")
            except Exception as e:
                print(f"[{img_file}] 에러 발생: {e}")