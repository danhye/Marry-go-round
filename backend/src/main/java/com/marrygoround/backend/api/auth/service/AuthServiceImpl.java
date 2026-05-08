package com.marrygoround.backend.api.auth.service;

import com.marrygoround.backend.api.auth.dto.request.SignupRequestDto;
import com.marrygoround.backend.api.user.entity.User;
import com.marrygoround.backend.api.user.repository.UserRepository;
import com.marrygoround.backend.global.exception.GlobalException;
import com.marrygoround.backend.global.response.ResultCode;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void register(SignupRequestDto request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new GlobalException(ResultCode.EMAIL_ALREADY_EXISTS);
        }
        if (userRepository.existsByNickname(request.getNickname())) {
            throw new GlobalException(ResultCode.NICKNAME_ALREADY_EXISTS);
        }

        User user = User.builder()
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .nickname(request.getNickname())
                .name(request.getName())
                .birth(request.getBirth())
                .gender(request.getGender())
                .availableTime(request.getAvailableTime())
                .build();

        userRepository.save(user);
    }
}
