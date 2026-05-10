package com.marrygoround.backend.api.email.controller;

import com.marrygoround.backend.api.email.dto.request.SendVerificationCodeRequestDto;
import com.marrygoround.backend.api.email.service.EmailService;
import com.marrygoround.backend.global.response.CommonResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/auth/email")
@RequiredArgsConstructor
public class EmailController {

    private static final long VERIFICATION_TTL_SECONDS = 300;

    private final EmailService emailService;

    @PostMapping("/send-code")
    public ResponseEntity<CommonResponse<Map<String, Object>>> sendVerificationCode(
            @Valid @RequestBody SendVerificationCodeRequestDto request) {
        emailService.sendVerificationCode(request.getEmail());
        return ResponseEntity.ok(CommonResponse.success(Map.of(
                "message", "인증 코드를 발송했습니다. 5분 안에 입력해주세요.",
                "expiresIn", VERIFICATION_TTL_SECONDS
        )));
    }
}
