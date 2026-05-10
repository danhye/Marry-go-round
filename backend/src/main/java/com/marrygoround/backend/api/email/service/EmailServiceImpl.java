package com.marrygoround.backend.api.email.service;

import com.marrygoround.backend.api.email.entity.EmailVerification;
import com.marrygoround.backend.api.email.entity.EmailVerificationRepository;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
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

        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, false, "UTF-8");
            helper.setFrom(fromEmail);
            helper.setTo(email);
            helper.setSubject("[메리고라운드] 이메일 인증 코드");
            helper.setText(buildEmailHtml(code), true);
            mailSender.send(message);
        } catch (MessagingException e) {
            throw new RuntimeException("이메일 발송에 실패했습니다.", e);
        }
    }

    private String buildEmailHtml(String code) {
        return "<div style='font-family: Arial, sans-serif; line-height: 1.6;'>" +
                "<p style='margin:0 0 10px 0;'>안녕하세요, <strong>메리고라운드</strong>입니다.</p>" +
                "<p style='margin:0 0 10px 0;'>아래 인증 코드를 입력해 주세요.</p>" +
                "<p style='margin:18px 0 18px 0;'>" +
                "<span style='font-size: 36px; font-weight: 800; letter-spacing: 10px;'>" +
                code +
                "</span>" +
                "</p>" +
                "<p style='margin:0 0 10px 0;'>인증 코드는 발급 후 <strong>5분 동안</strong> 유효합니다.</p>" +
                "<p style='margin:0 0 10px 0; color:#666;'>본인이 요청한 메일이 아니라면, 이 메일을 무시해 주세요.</p>" +
                "</div>";
    }

    private String generateCode() {
        SecureRandom random = new SecureRandom();
        int code = random.nextInt(900000) + 100000;  // 100000 ~ 999999
        return String.valueOf(code);
    }
}
