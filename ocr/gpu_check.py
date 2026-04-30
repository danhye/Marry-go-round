import torch
print(f"Pytorch GPU 사용 가능 여부 : {torch.cuda.is_available()}")

import paddle

# AnalysisConfig에 없는 함수를 임시로 생성하여 에러를 방지합니다.
if paddle.is_compiled_with_cuda():
    try:
        from paddle.base.libpaddle import AnalysisConfig
        if not hasattr(AnalysisConfig, 'set_optimization_level'):
            # 아무 일도 하지 않는 가짜 함수 연결
            AnalysisConfig.set_optimization_level = lambda self, level: None
            print("✅ AnalysisConfig 패치 적용 완료")
    except ImportError:
        pass

try:
    print(f"Paddle GPU 사용 가능 여부 : {paddle.device.is_compiled_with_cuda()}")
except Exception as e:
    print("Paddle GPU 에러 발생", e)

from paddleocr import PaddleOCR
try:
    ocr = PaddleOCR(lang='korean')
    print("PaddleOCR 로드 성공")
except Exception as e:
    print("PaddleOCR 에러 발생", e)