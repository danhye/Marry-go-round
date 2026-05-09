package com.marrygoround.backend.api.auth.service;

import com.marrygoround.backend.api.auth.dto.request.SignInRequestDto;
import com.marrygoround.backend.api.auth.dto.request.SignupRequestDto;
import com.marrygoround.backend.api.auth.dto.response.SignInResponseDto;
import jakarta.servlet.http.HttpServletResponse;

public interface AuthService {

    void register(SignupRequestDto request);

    SignInResponseDto signIn(SignInRequestDto request, HttpServletResponse response);
}
