# S14P31A102 - Marry Go Round

AI가 사진 속 라이프스타일을 분석해 취향이 맞는 8명을 짝지어주고, 화상 로테이션 소개팅부터 매칭 성사 후 1:1 채팅까지 이어지는 **AI 화상 소개팅 서비스**입니다.

---

## 목차

- [서비스 소개](#서비스-소개)
- [사용자 여정](#사용자-여정-한눈에-보기)
- [핵심 기능](#핵심-기능)
- [주요 흐름 상세](#주요-흐름-상세)
- [API 개요](#api-개요)
- [시스템 아키텍처](#시스템-아키텍처)
- [기술 스택](#기술-스택)
- [폴더 구조](#폴더-구조)
- [로컬 실행 방법](#로컬-실행-방법)
- [관련 문서](#관련-문서)
- [협업 컨벤션](#협업-컨벤션)

---

## 서비스 소개

**Marry Go Round**는 매주 2회(주말·평일) 신청자를 모아 AI가 유사한 라이프스타일 태그를 가진 남녀 각 4명씩(총 8명)을 한 그룹으로 매칭하고, 화상 채팅으로 4라운드 로테이션 소개팅을 진행하는 서비스입니다. 각 라운드가 끝나면 참가자는 마음에 든 상대에게 투표하고, 서로 투표한 상대와는 자동으로 1:1 채팅방이 열립니다.

가입 시 이메일 인증과 신분증 OCR 인증(이름·생년·성별 대조)으로 실명을 확인하고, 프로필 사진은 AI(sLLM 기반 VLM)가 분석해 `아웃도어`, `감성카페`, `반려동물`, `여행` 등 라이프스타일 태그를 자동으로 붙입니다. 이 태그가 매칭 배치 때 유사도 계산의 재료가 됩니다.

## 사용자 여정 한눈에 보기

```
1. 회원가입          이메일 인증 → 신분증 OCR 실명 인증 → 프로필 입력
2. 프로필·AI 태깅    사진 3~10장 업로드 → AI가 이미지별 라이프스타일 태그 자동 분석
3. 소개팅 신청       주말(WEEKEND) / 평일(WEEKDAY) 슬롯 중 선택해 신청
4. AI 매칭 배치      매주 금·화 마감 후, 태그 유사도로 남4·여4 그룹을 구성
5. 대기실            매칭 성사 시 예정 시각에 맞춰 카메라 미리보기 대기실 입장
6. 화상 로테이션     1:1 화상 채팅 4라운드, 라운드마다 상대가 바뀜 (부적절 상대는 신고 가능)
7. 투표              라운드 종료 후 마음에 든 상대에게 투표
8. 매칭 성사·채팅    서로 투표한 상대와 1:1 채팅방 자동 개설 (실시간 메시지)
```

## 핵심 기능

### 인증/가입 (`auth`, `email`, `identity`)
- 이메일 인증 코드 발송·검증 (Gmail SMTP)
- 신분증 이미지 OCR로 이름·생년·성별을 추출해 가입 정보와 대조하는 실명 인증 (AI 서버 `PaddleOCR` + `YOLO` 파이프라인)
- JWT 기반 로그인/재발급/로그아웃, Redis에 리프레시 토큰 관리

### 프로필/사진 (`user`)
- 프로필 정보 입력·수정, 마이페이지 조회
- 프로필 사진 3~10장 업로드(AWS S3 저장), 대표 사진 지정, 삭제
- 사진 등록·삭제 시 AI 서버로 태깅 이벤트 발행(직접 API 호출 아님)

### AI 라이프스타일 태깅 (`ai-server`)
- 회원가입/사진 등록/삭제 이벤트를 RabbitMQ로 비동기 수신
- Ollama VLM(`gemma4:e2b`)이 이미지 1장당 라이프스타일 태그 최대 3개를 부여 (`아웃도어`, `감성카페`, `반려동물`, `미니멀리스트`, `헬스/운동`, `맛집탐방`, `여행`, `음악/공연`, `패션/뷰티`, `게임/덕질` 중 화이트리스트 매칭)
- 결과는 AI 서버 전용 테이블 `user_image_tags`에 저장, 백엔드는 이 테이블을 직접 조회하지 않음

### 소개팅 신청/매칭 (`session`, `matching`)
- 주말(WEEKEND)/평일(WEEKDAY) 풀 신청·취소, 신청 마감 시각 관리
- 매주 금·화 마감 후 신청자 전원 정보를 AI 서버로 이벤트 발행
- AI 매칭 워커가 태그 유사도로 남4·여4(8인) 그룹을 구성해 결과를 회신하면 `MatchingResultConsumer`가 세션(`READY`)과 참가자 상태(`MATCHED`/`UNMATCHED`)를 생성

### 화상 로테이션 (`round`, `session`)
- OpenVidu(WebRTC) 기반 대기실 입장, 세션 진행 시각에 맞춰 자동으로 라운드 전환
- 라운드마다 1:1 상대가 바뀌는 페어링, 세션 입장 토큰 발급
- 부적절한 상대는 신고(`report`) 가능, 신고 시 강제 퇴장 처리

### 투표/매칭 성사 (`vote`)
- 세션 종료 후 각 라운드 상대 중 마음에 든 사람에게 투표
- 서로 투표한 경우 매칭 성사로 판정, 투표 마감 시각 이후에는 투표 불가

### 채팅 (`chat`)
- 매칭 성사된 커플 전용 1:1 채팅방 자동 개설
- STOMP(WebSocket, `/ws`) 기반 실시간 메시지 송수신, 읽음 처리

### 알림
- 매칭 결과·채팅 등 인앱 알림, 프론트에서 실시간 구독 처리

## 주요 흐름 상세

### 1. 회원가입 & 실명 인증

```mermaid
sequenceDiagram
    participant U as 사용자
    participant FE as Frontend
    participant BE as Spring API
    participant AI as AI Server (OCR)
    participant S3 as AWS S3

    U->>FE: 이메일 입력
    FE->>BE: POST /api/auth/email/send-code
    BE-->>U: 인증 코드 메일 발송 (SMTP)
    U->>FE: 인증 코드 입력
    FE->>BE: POST /api/auth/email/verify-code
    U->>FE: 신분증 이미지 업로드
    FE->>BE: POST /api/auth/id-card/upload
    BE->>AI: 이름·생년·성별 OCR 추출 요청
    AI-->>BE: 추출 결과
    BE-->>FE: 가입 정보와 대조 결과
    U->>FE: 프로필 입력 후 가입
    FE->>BE: POST /api/auth/register (multipart)
    BE->>S3: 프로필 사진 업로드
    BE-->>FE: 가입 완료 (JWT 발급)
```

### 2. AI 라이프스타일 태깅 (이벤트 기반, 완전 비동기)

```mermaid
sequenceDiagram
    participant BE as Spring API
    participant MQ as RabbitMQ (ai.events)
    participant W as ai-worker
    participant OL as Ollama VLM
    participant DB as user_image_tags

    BE->>MQ: publish image.tag.requested (image_id, user_id, image_url)
    MQ->>W: consume (prefetch=1)
    W->>OL: 이미지 다운로드·리사이즈 후 태깅 요청 (format=json)
    OL-->>W: 태그 결과
    W->>DB: upsert (tags, status=COMPLETED)
    Note over BE,DB: 삭제 시 image.tag.deleted 이벤트로 동일 파이프라인에서 DELETE
```

### 3. 매칭 배치 (매주 금·화 실행)

```mermaid
sequenceDiagram
    participant SCH as Scheduler (Spring)
    participant MQ as RabbitMQ (ai.events)
    participant MW as ai-matching-worker
    participant TAGDB as user_image_tags
    participant BE as Spring API (Consumer)

    SCH->>MQ: publish matching.round.requested (신청자 전원 + 성별)
    MQ->>MW: consume
    MW->>TAGDB: 신청자 태그 조회
    MW->>MW: 태그 유사도로 남4·여4 그룹화 (미매칭자 별도 처리)
    MW->>MQ: publish matching.round.completed (groups[], unmatched_user_ids[])
    MQ->>BE: MatchingResultConsumer 수신
    BE->>BE: sessions(READY) + session_participants(MATCHED/UNMATCHED) 생성
```

### 4. 화상 로테이션 → 투표 → 채팅

```mermaid
sequenceDiagram
    participant U as 참가자
    participant FE as Frontend
    participant BE as Spring API
    participant OV as OpenVidu

    U->>FE: 대기실 입장
    FE->>BE: GET /api/sessions/{id}/timer
    BE-->>FE: 라운드 상태·잔여 시간
    FE->>BE: GET /api/sessions/{id}/entry-token
    BE->>OV: 세션/토큰 발급
    OV-->>FE: WebRTC 1:1 연결
    Note over U,OV: 4라운드 동안 상대 자동 로테이션 (라운드 사이 대기시간 포함)
    U->>FE: 라운드 종료 후 투표
    FE->>BE: POST /api/sessions/{id}/vote
    Note over BE: 상호 투표 시 매칭 성사 판정
    BE-->>FE: 채팅방 생성 알림
    U->>FE: 1:1 채팅
    FE->>BE: STOMP /pub·/sub (WebSocket)
```

## API 개요

주요 REST API는 도메인 컨트롤러 단위로 나뉘어 있으며, 로컬 실행 시 `http://localhost:8080/swagger-ui.html`에서 전체 명세를 확인할 수 있습니다.

| 도메인 | 대표 엔드포인트 |
|---|---|
| 인증(auth) | `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/refresh`, `POST /api/auth/logout` |
| 이메일 인증(email) | `POST /api/auth/email/send-code`, `POST /api/auth/email/verify-code` |
| 실명 인증(identity) | `POST /api/auth/id-card/upload` |
| 사용자/프로필(user) | `GET /api/users/me`, `PATCH /api/users/me`, `GET /api/users/{userId}/profile`, `GET /api/users/check` |
| 프로필 사진(user) | `POST /api/users/me/images`, `GET /api/users/me/images`, `DELETE /api/users/me/images/{imageId}`, `PATCH /api/users/me/images/{imageId}/representative` |
| 소개팅 신청(session) | `POST /api/sessions/apply`, `DELETE /api/sessions/apply`, `GET /api/sessions/my` |
| 세션 진행(session/round) | `GET /api/sessions/{sessionId}/timer`, `GET /api/sessions/{sessionId}/rounds/current`, `GET /api/sessions/{sessionId}/entry-token`, `GET·PUT /api/sessions/{sessionId}/memo` |
| 신고(report) | `POST /api/sessions/{sessionId}/reports` |
| 투표(vote) | `GET·POST /api/sessions/{sessionId}/vote` |
| 채팅(chat) | `GET /api/chat-rooms`, `GET /api/chat-rooms/{chatRoomId}/messages`, `POST /api/chat-rooms/{chatRoomId}/messages`, `PATCH /api/chat-rooms/{chatRoomId}/read` |
| 실시간(WebSocket) | STOMP 엔드포인트 `/ws` (SockJS), 구독 prefix `/sub`, 발행 prefix `/pub` |
| 테스트 전용(test) | `POST /api/test/matching/trigger`, `POST /api/test/session/setup`, `POST /api/test/session/vote-setup` (local 전용, [`exec/04-demo-scenario.md`](exec/04-demo-scenario.md) 참고) |

## 시스템 아키텍처

```
┌────────────┐      HTTPS/WSS      ┌──────────────┐
│  Frontend  │ ───────────────────▶│    nginx      │  (prod 프로필, TLS)
│ React+Vite │                     └──────┬───────┘
└────────────┘                            │
                                           ▼
                                 ┌───────────────────┐        ┌────────────┐
                                 │   spring-api        │──────▶│  OpenVidu   │ (WebRTC 화상)
                                 │  (Spring Boot 3.5)  │       └────────────┘
                                 └─────┬───────┬──────┘
                     ┌─────────────────┘       └───────────────────┐
                     ▼                                             ▼
             ┌───────────────┐   RabbitMQ(ai.events)      ┌────────────────┐
             │ Postgres/Redis │◀──────────────────────────│   ai-api        │ (FastAPI)
             └───────────────┘   image.tag.* / matching.* │  ai-worker      │
                                                            │  ai-matching-   │
                                                            │  worker         │
                                                            └───────┬────────┘
                                                                    ▼
                                                          ┌──────────────────┐
                                                          │ Ollama (VLM 태깅) │
                                                          │ PaddleOCR/YOLO    │
                                                          │ (신분증 인식)      │
                                                          └──────────────────┘
```

- **백엔드 ↔ AI 서버**는 동기 API가 아니라 **RabbitMQ 이벤트**로 통신합니다. 회원가입/이미지 등록·삭제 시 `image.tag.*` 이벤트를, 매주 금·화 매칭 배치 시 `matching.round.*` 이벤트를 주고받습니다.
- 백엔드는 AI 서버가 만든 태그 데이터(`user_image_tags`)를 직접 조회하지 않고, 매칭 그룹 결과만 이벤트로 전달받아 세션을 생성합니다.
- 상세 계약은 [`Docs/ai-api-spec.md`](Docs/ai-api-spec.md), [`Docs/ai-matching-api-spec.md`](Docs/ai-matching-api-spec.md) 참고.

## 기술 스택

| 구분 | 스택 | 선택 이유 |
|---|---|---|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, MUI/Radix UI, react-router, openvidu-browser, @stomp/stompjs | SPA 라우팅과 WebRTC(OpenVidu)·실시간 채팅(STOMP)을 한 화면 전환 없이 처리 |
| Backend | Java 17, Spring Boot 3.5(Web/Security/JPA/Redis/AMQP/WebSocket/Mail), JWT, Spring Cloud AWS(S3) | 세션/매칭 같은 상태 전이가 많은 도메인 로직을 JPA 엔티티로 명확히 표현, Security+JWT로 인증 일원화 |
| AI Server | Python 3.11, FastAPI, Ollama(gemma4:e2b VLM 태깅), PaddleOCR + YOLO(ultralytics) 기반 신분증 인식 | 이미지 태깅·OCR처럼 Python ML 생태계가 강한 작업을 백엔드와 분리해 독립 배포·스케일 |
| Data/Infra | PostgreSQL 16, Redis 7.4, RabbitMQ 3.13, OpenVidu 2.30(WebRTC), Docker Compose, nginx, Jenkins | RabbitMQ로 백엔드·AI 서버 간 강결합 없이 이벤트 연동, OpenVidu로 WebRTC 시그널링·미디어 서버를 직접 구축 없이 확보 |
| 외부 서비스 | AWS S3(이미지 저장), Gmail SMTP(이메일 인증) | 별도 인프라 구축 없이 안정적인 파일 저장·메일 발송 확보 |

## 폴더 구조

```
.
├── backend/                     # Spring Boot API
│   └── src/main/java/.../api/
│       ├── auth/                # 회원가입·로그인·JWT 재발급
│       ├── email/                # 이메일 인증 코드 발송·검증
│       ├── identity/             # 신분증 OCR 실명 인증
│       ├── user/                 # 프로필, 프로필 사진
│       ├── session/              # 소개팅 신청, 세션 상태·타이머
│       ├── matching/             # AI 매칭 요청 publish·결과 consume
│       ├── round/                # 라운드 초기화, 화상 입장 토큰
│       ├── report/                # 신고
│       ├── vote/                 # 투표·매칭 성사 판정
│       ├── chat/                 # 1:1 채팅방·메시지 (STOMP)
│       └── test/                 # 로컬 전용 테스트 API
├── frontend/                     # React + Vite SPA
│   └── src/
│       ├── app/components/       # 화면 단위 컴포넌트 (Landing·Signup·Home·Profile·VideoCall·Vote·Chat 등)
│       ├── api/                   # 백엔드 REST 호출 래퍼
│       └── notifications/         # 인앱 알림 구독·상태 관리
├── ai-server/                    # FastAPI
│   └── app/
│       ├── api/v1/                # 태깅 검증용 동기 엔드포인트, health
│       ├── services/               # OCR(PaddleOCR+YOLO), 이미지 태깅(VLM) 서비스 로직
│       ├── worker.py                # 이미지 태깅 RabbitMQ 컨슈머
│       └── matching_worker.py       # 매칭 배치 RabbitMQ 컨슈머
├── infra/                        # nginx, OpenVidu 설정
├── Docs/                          # 백엔드·AI 서버 협업용 인터페이스 명세
├── exec/                          # 포팅 매뉴얼(빌드·배포·시연 시나리오)
└── docker-compose.yml
```

## 로컬 실행 방법

```bash
git clone <repository-url>
cd S14P31A102
cp .env.example .env   # 값 채우기 (AWS/SMTP/JWT 등)

docker compose --env-file .env up -d --build
docker exec marry-go-round-ollama ollama pull gemma4:e2b
docker exec marry-go-round-ollama ollama pull qllama/multilingual-e5-small

curl -s http://127.0.0.1:8080/actuator/health
curl -s http://127.0.0.1:8000/api/v1/health
```

시연 계정과 시나리오는 [`exec/04-demo-scenario.md`](exec/04-demo-scenario.md)에 정리되어 있습니다.

> AI 서버(`paddlepaddle-gpu`)는 x86_64 전용 패키지를 사용하므로, Apple Silicon 등 arm64 로컬 환경에서는 정상 동작하지 않을 수 있습니다. 배포 대상인 x86_64 EC2 환경 기준으로 검증되었습니다.

## 관련 문서

| 문서 | 내용 |
|---|---|
| [`exec/01-build-deploy.md`](exec/01-build-deploy.md) | 소프트웨어 스택, 빌드·배포 절차 |
| [`exec/02-external-services.md`](exec/02-external-services.md) | 외부 서비스(AWS S3, Gmail SMTP) 연동 정보 |
| [`exec/04-demo-scenario.md`](exec/04-demo-scenario.md) | 시연 시나리오 (화면·클릭 단위) |
| [`Docs/ai-api-spec.md`](Docs/ai-api-spec.md) | 백엔드 ↔ AI 서버 이미지 태깅 인터페이스 계약 |
| [`Docs/ai-matching-api-spec.md`](Docs/ai-matching-api-spec.md) | 백엔드 ↔ AI 서버 매칭 배치 인터페이스 계약 |
| [`Docs/ai-tagging-plan.md`](Docs/ai-tagging-plan.md) | AI 이미지 태깅 구현 계획 |

---

## 협업 컨벤션

팀원 간 브랜치·커밋·MR을 통일된 규칙으로 관리하기 위한 컨벤션입니다.

### 1. Git Flow
- `main`: 최종 배포 브랜치
- `develop`: 통합 개발 브랜치
- 기능/이슈 브랜치는 `develop`에서 생성 후 `develop`으로 MR
- 모든 MR은 팀원 리뷰 후 승인되면 머지

### 2. Branch Convention
- 형식: `type/PART/이슈번호-작업내용`
- PART: `FE | BE | AI | INFRA`
- 예시: `feat/BE/96-guest-login`

### 3. Commit Convention
- 형식: `[type] PART: 작업 내용 (S14P31A102-지라번호)`
- type: `feat | fix | docs | refactor | test | chore`
- PART: `FE | BE | AI | INFRA`
- 예시 1: `[feat] BE: 게스트 로그인 API 구현 (S14P31A102-2)`
- 예시 2: `[chore] AI: 채팅기능 Docker 설정 변경 (S14P31A102-135)`

### 4. Merge Request Convention
- 제목 형식: `[type][PART] 작업 내용을 한국어로 작성 (S14P31A102-지라번호)`
- 예시: `[feat][BE] 게스트 로그인 API 구현 (S14P31A102-2)`

MR 본문 템플릿:

```md
## relavant issue number
- S14P31A102-000

## 어떤 이유로 MR를 하셨나요?
- [ ] feature 병합 (feature issue 번호를 남겨주세요)
- [ ] 버그 수정 (issue 번호를 남겨주세요)
- [ ] 코드 개선
- [ ] 기타 (아래에 자세한 내용 기입해주세요)

## 세부 내용
- 왜 해당 MR이 필요한지 자세하게 설명해주세요
- 세부사항을 항목으로 설명해주세요
```
