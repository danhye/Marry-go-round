package com.marrygoround.backend.api.email.service;

import com.marrygoround.backend.api.email.entity.EmailVerification;
import com.marrygoround.backend.api.email.entity.EmailVerificationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;

@Service
@RequiredArgsConstructor
public class EmailServiceImpl implements EmailService {

    private static final long VERIFICATION_TTL_SECONDS = 300;  // 5분

    private final JavaMailSender mailSender;
    private final EmailVerificationRepository emailVerificationRepository;

    @Value("${spring.mail.username}")
    private String fromEmail;

    @Override
    public void sendVerificationCode(String email) {
        String code = generateCode();

        emailVerificationRepository.save(EmailVerification.builder()
                .email(email)
                .code(code)
                .ttl(VERIFICATION_TTL_SECONDS)
                .build());

        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(fromEmail);
        message.setTo(email);
        message.setSubject("[메리고라운드] 이메일 인증코드");
        message.setText("인증코드: " + code + "\n\n인증코드는 5분간 유효합니다.");
        mailSender.send(message);
    }

    private String generateCode() {
        SecureRandom random = new SecureRandom();
        int code = random.nextInt(900000) + 100000;  // 100000 ~ 999999
        return String.valueOf(code);
    }
}
