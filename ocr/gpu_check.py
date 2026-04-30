import torch
print(f"Pytorch GPU 사용 가능 여부 : {torch.cuda.is_available()}")

import paddle
try:
    print(f"Paddle GPU 사용 가능 여부 : {paddle.device.is_compiled_with_cuda()}")
except Exception as e:
    print("Paddle GPU 에러 발생", e)

from paddleocr import PaddleOCR
try:
    ocr = PaddleOCR(lang='ko')
    print("PaddleOCR 로드 성공")
except Exception as e:
    print("PaddleOCR 에러 발생", e)