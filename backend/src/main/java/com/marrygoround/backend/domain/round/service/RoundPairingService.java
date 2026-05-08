package com.marrygoround.backend.domain.round.service;

import com.marrygoround.backend.domain.round.dto.InitializePairingsRequest;
import com.marrygoround.backend.domain.round.dto.RoundPairingInfo;
import com.marrygoround.backend.domain.round.dto.RoundTokenResponse;
import com.marrygoround.backend.domain.round.repository.RoundPairingRedisRepository;
import com.marrygoround.backend.global.exception.GlobalException;
import com.marrygoround.backend.global.response.ResultCode;
import io.openvidu.java.client.Connection;
import io.openvidu.java.client.ConnectionProperties;
import io.openvidu.java.client.ConnectionType;
import io.openvidu.java.client.OpenVidu;
import io.openvidu.java.client.OpenViduHttpException;
import io.openvidu.java.client.OpenViduJavaClientException;
import io.openvidu.java.client.OpenViduRole;
import io.openvidu.java.client.Session;
import io.openvidu.java.client.SessionProperties;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class RoundPairingService {

    private final OpenVidu openVidu;
    private final RoundPairingRedisRepository redisRepository;


    // TODO : 남녀 비율 다를 경우 추후 고려 필요

    /**
     * 전체 라운드의 1:1 페어링을 계산한 후 Redis에 저장
     *
     * 라운드-로빈 알고리즘 사용 : 
     *   남성 목록은 고정하고, 여성 목록을 라운드마다 오른쪽으로 1칸씩 로테이션
     *
     *   예시 (남성 3명, 여성 3명, 3라운드):
     *     라운드 1: (M0, W0), (M1, W1), (M2, W2)
     *     라운드 2: (M0, W1), (M1, W2), (M2, W0)  ← 여성 1칸 로테이션
     *     라운드 3: (M0, W2), (M1, W0), (M2, W1)  ← 여성 2칸 로테이션
     *
     * 페어링 정보는 양방향으로 저장 
     *
     * @param sessionId 소개팅 세션 ID
     * @param request   남성/여성 참여자 목록 및 총 라운드 수를 포함한 초기화 요청
     * @throws GlobalException 총 라운드 수가 참여자 수를 초과하는 경우 (INVALID_INPUT)
     */
    public void initializePairings(String sessionId, InitializePairingsRequest request) {
        List<String> males = request.getMaleUserIds();
        List<String> females = request.getFemaleUserIds();
        int totalRounds = request.getTotalRounds();

        // 총 라운드 수 검증
        if (totalRounds > males.size() || totalRounds > females.size()) {
            throw new GlobalException(ResultCode.INVALID_INPUT);
        }

        log.info("라운드 페어링 초기화 시작: sessionId={}, 남성 {}명, 여성 {}명, {}라운드",
                sessionId, males.size(), females.size(), totalRounds);

        for (int round = 1; round <= totalRounds; round++) {
            for (int i = 0; i < males.size(); i++) {
                String maleId = males.get(i);
                // 라운드가 증가할수록 여성 목록이 오른쪽으로 한 칸씩 이동하여 다른 상대와 매칭
                String femaleId = females.get((i + round - 1) % females.size());

                // OpenVidu 세션 ID는 두 사용자가 동일한 방에 입장할 수 있도록 생성
                // 같은 sessionId, round, pairIndex면 항상 동일한 값이 보장됨
                String openViduSessionId = buildOpenViduSessionId(sessionId, round, i);

                // 페어링 정보는 양방향 저장
                redisRepository.savePairing(sessionId, round, maleId,
                        new RoundPairingInfo(femaleId, openViduSessionId));

                redisRepository.savePairing(sessionId, round, femaleId,
                        new RoundPairingInfo(maleId, openViduSessionId));
            }
        }

        log.info("라운드 페어링 초기화 완료: sessionId={}", sessionId);
    }

    /**
     * OpenVidu 연결 토큰 발급
     *
     * 처리 순서:
     *   1. Redis에서 해당 사용자의 페어링 정보 조회 (상대방 ID + OpenVidu 세션 ID)
     *   2. OpenVidu 서버에 세션이 없으면 새로 생성, 이미 있으면 기존 세션을 재사용
     *   3. OpenVidu 세션에 PUBLISHER 권한 연결 토큰을 생성하여 반환
     *
     * @param sessionId   소개팅 세션 ID
     * @param roundNumber 현재 라운드 번호
     * @param userId      토큰을 발급받을 사용자 ID
     * @return 발급된 OpenVidu 토큰, 상대방 ID, 라운드 번호, OpenVidu 세션 ID를 담은 응답
     * @throws GlobalException 페어링 정보가 없는 경우 (ROUND_PAIRING_NOT_FOUND)
     * @throws GlobalException OpenVidu 세션 생성 또는 토큰 발급 실패 시
     */
    public RoundTokenResponse getCurrentRoundToken(String sessionId, int roundNumber, String userId) {
        // 1. Redis에서 사용자의 라운드 페어링 정보 조회
        RoundPairingInfo pairingInfo = redisRepository.findPairing(sessionId, roundNumber, userId)
                .orElseThrow(() -> new GlobalException(ResultCode.ROUND_PAIRING_NOT_FOUND));

        String openViduSessionId = pairingInfo.getOpenViduSessionId();

        // 2. OpenVidu 세션 가져오기 (없으면 생성, 있으면 기존 세션 재사용)
        Session openViduSession = getOrCreateOpenViduSession(openViduSessionId);

        // 3. PUBLISHER 권한으로 OpenVidu 연결 토큰 생성
        String token = createConnectionToken(openViduSession);

        log.info("OpenVidu 토큰 발급 완료: sessionId={}, round={}, userId={}", sessionId, roundNumber, userId);

        return new RoundTokenResponse(token, pairingInfo.getPartnerId(), roundNumber, openViduSessionId);
    }

    /**
     * OpenVidu 서버에서 세션을 가져오거나, 없으면 새로 생성
     * 
     * @param openViduSessionId 생성하거나 조회할 OpenVidu 세션 ID
     * @return OpenVidu Session 객체
     * @throws GlobalException 세션 생성 또는 조회 실패 시 (OPENVIDU_SESSION_CREATE_FAILED)
     */
    private Session getOrCreateOpenViduSession(String openViduSessionId) {
        try {
            SessionProperties properties = new SessionProperties.Builder()
                    .customSessionId(openViduSessionId)
                    .build();
            return openVidu.createSession(properties);

        } catch (OpenViduHttpException e) {
            if (e.getStatus() == 409) {
                // 409 Conflict: 해당 customSessionId의 세션이 이미 존재함
                // 서버의 활성 세션 목록을 새로고침한 뒤 해당 세션을 반환
                log.debug("OpenVidu 세션 이미 존재, 기존 세션 재사용: {}", openViduSessionId);
                try {
                    openVidu.fetch();
                    return openVidu.getActiveSessions().stream()
                            .filter(s -> s.getSessionId().equals(openViduSessionId))
                            .findFirst()
                            .orElseThrow(() -> new GlobalException(ResultCode.OPENVIDU_SESSION_NOT_FOUND));
                } catch (OpenViduJavaClientException | OpenViduHttpException fetchEx) {
                    log.error("OpenVidu 활성 세션 목록 조회 실패", fetchEx);
                    throw new GlobalException(ResultCode.OPENVIDU_SESSION_CREATE_FAILED);
                }
            }
            log.error("OpenVidu 세션 생성 실패: sessionId={}, status={}", openViduSessionId, e.getStatus(), e);
            throw new GlobalException(ResultCode.OPENVIDU_SESSION_CREATE_FAILED);

        } catch (OpenViduJavaClientException e) {
            log.error("OpenVidu 클라이언트 내부 오류: sessionId={}", openViduSessionId, e);
            throw new GlobalException(ResultCode.OPENVIDU_SESSION_CREATE_FAILED);
        }
    }

    /**
     * OpenVidu 세션에 PUBLISHER 권한으로 연결 토큰 생성
     *
     * @param session 토큰을 생성할 OpenVidu 세션
     * @return 연결 토큰 문자열 
     * @throws GlobalException 토큰 생성 실패 시 (OPENVIDU_TOKEN_CREATE_FAILED)
     */
    private String createConnectionToken(Session session) {
        try {
            ConnectionProperties connectionProperties = new ConnectionProperties.Builder()
                    .type(ConnectionType.WEBRTC)
                    .role(OpenViduRole.PUBLISHER)
                    .build();
            Connection connection = session.createConnection(connectionProperties);
            return connection.getToken();

        } catch (OpenViduJavaClientException | OpenViduHttpException e) {
            log.error("OpenVidu 연결 토큰 생성 실패", e);
            throw new GlobalException(ResultCode.OPENVIDU_TOKEN_CREATE_FAILED);
        }
    }

    /**
     * 세션 종료 시 Redis에서 삭제
     *
     * @param sessionId   소개팅 세션 ID
     * @param totalRounds 총 라운드 수
     * @param allUserIds  세션에 참여한 모든 사용자 ID 목록
     */
    public void deleteAllPairings(String sessionId, int totalRounds, List<String> allUserIds) {
        redisRepository.deleteAllPairings(sessionId, totalRounds, allUserIds);
        log.info("세션 라운드 페어링 삭제 요청 완료: sessionId={}", sessionId);
    }

    /**
     * OpenVidu 세션 ID 생성
     *
     * 형식: dating-{sessionId}-r{round}-p{pairIndex}
     * 예시: dating-f47ac10b-r2-p1
     *
     * @param sessionId  소개팅 세션 ID
     * @param round      라운드 번호
     * @param pairIndex  페어 인덱스 (남성 목록의 인덱스 기준)
     * @return OpenVidu 세션 ID 문자열
     */
    private String buildOpenViduSessionId(String sessionId, int round, int pairIndex) {
        return String.format("dating-%s-r%d-p%d", sessionId, round, pairIndex);
    }
}
