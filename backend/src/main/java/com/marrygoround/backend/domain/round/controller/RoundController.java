package com.marrygoround.backend.domain.round.controller;

import com.marrygoround.backend.domain.round.dto.InitializePairingsRequest;
import com.marrygoround.backend.domain.round.dto.RoundTokenResponse;
import com.marrygoround.backend.domain.round.service.RoundPairingService;
import com.marrygoround.backend.global.response.CommonResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/sessions")
@RequiredArgsConstructor
public class RoundController {

    private final RoundPairingService roundPairingService;

    /**
     * 세션의 전체 라운드 페어링 초기화
     * 
     * @param sessionId 소개팅 세션 ID (Path Variable)
     * @param request   남성/여성 참여자 목록 및 총 라운드 수
     * @return 성공 시 200 OK, 데이터 없음
     */
    @PostMapping("/{sessionId}/rounds/initialize")
    public ResponseEntity<CommonResponse<Void>> initializePairings(
            @PathVariable String sessionId,
            @Valid @RequestBody InitializePairingsRequest request
    ) {
        roundPairingService.initializePairings(sessionId, request);
        return ResponseEntity.ok(CommonResponse.success(null));
    }

    /**
     * OpenVidu 연결 토큰을 발급
     * TODO: JWT 로 변경
     *
     * @param sessionId   소개팅 세션 ID (Path Variable)
     * @param roundNumber 현재 라운드 번호 (Query Parameter)
     * @param userId      토큰을 발급받을 사용자 ID (JWT 인증 구현 전 임시 파라미터)
     * @return 발급된 OpenVidu 토큰 및 상대방 정보
     */
    @GetMapping("/{sessionId}/rounds/token")
    public ResponseEntity<CommonResponse<RoundTokenResponse>> getRoundToken(
            @PathVariable String sessionId,
            @RequestParam int roundNumber,
            @RequestParam String userId
    ) {
        RoundTokenResponse response = roundPairingService.getCurrentRoundToken(sessionId, roundNumber, userId);
        return ResponseEntity.ok(CommonResponse.success(response));
    }

    /**
     * 세션 종료 시 삭제
     * 
     * @param sessionId   소개팅 세션 ID (Path Variable)
     * @param totalRounds 총 라운드 수 (Query Parameter)
     * @param userIds     세션에 참여한 모든 사용자 ID 목록 (Query Parameter, 다중값)
     * @return 성공 시 200 OK, 데이터 없음
     */
    @DeleteMapping("/{sessionId}/rounds")
    public ResponseEntity<CommonResponse<Void>> deleteRoundPairings(
            @PathVariable String sessionId,
            @RequestParam int totalRounds,
            @RequestParam List<String> userIds
    ) {
        roundPairingService.deleteAllPairings(sessionId, totalRounds, userIds);
        return ResponseEntity.ok(CommonResponse.success(null));
    }
}
