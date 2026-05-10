package com.marrygoround.backend.api.email.service;

public interface EmailService {

    void sendVerificationCode(String email);
}
