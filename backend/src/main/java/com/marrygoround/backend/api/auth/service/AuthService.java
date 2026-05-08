package com.marrygoround.backend.api.auth.service;

import com.marrygoround.backend.api.auth.dto.request.SignupRequestDto;

public interface AuthService {

    void register(SignupRequestDto request);
}
