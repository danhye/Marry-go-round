package com.marrygoround.backend.api.auth.controller;

import com.marrygoround.backend.api.auth.dto.request.SignInRequestDto;
import com.marrygoround.backend.api.auth.dto.request.SignupRequestDto;
import com.marrygoround.backend.api.auth.dto.response.SignInResponseDto;
import com.marrygoround.backend.api.auth.service.AuthService;
import com.marrygoround.backend.global.response.CommonResponse;
import com.marrygoround.backend.global.response.ResultCode;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<CommonResponse<Void>> register(@Valid @RequestBody SignupRequestDto request) {
        authService.register(request);
        return ResponseEntity.ok(new CommonResponse<>(ResultCode.SUCCESS));
    }

    @PostMapping("/login")
    public ResponseEntity<CommonResponse<SignInResponseDto>> login(
            @Valid @RequestBody SignInRequestDto request,
            HttpServletResponse response) {
        SignInResponseDto result = authService.signIn(request, response);
        return ResponseEntity.ok(CommonResponse.success(result));
    }
}
