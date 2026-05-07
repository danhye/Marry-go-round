# Marry Go Round Infra

쿠버네티스를 사용하지 않고 웹서비스 형태로 운영하기 위한 Docker Compose 기반 인프라입니다.

## 구성 요소

- `nginx`: 외부 트래픽 진입점
- `spring-api`: Java 17 기반 메인 API
- `postgres`: 메인 데이터 저장소
- `redis`: 캐시/세션 저장소
- `fastapi`: 별도 AI 서버로 운영하고 URL만 환경변수로 연동

## 최초 실행

1. 루트의 `.env.example`을 복사해서 루트 `.env` 생성
2. 값 채우기
  - `SPRING_IMAGE`: 배포할 Spring 이미지 태그 (Jenkins가 자동 갱신)
  - `AI_SERVER_BASE_URL`: 별도 AI 서버 주소
  - `POSTGRES_PASSWORD`, `REDIS_PASSWORD`, `JWT_SECRET_KEY` 보안값
3. 실행

```bash
docker compose up -d --build
```

## 배포 갱신

1. Jenkins가 이미지 빌드/푸시 후 `SPRING_IMAGE`를 자동 갱신
2. 서버에서 재배포

```bash
docker compose --env-file .env pull
docker compose --env-file .env up -d
```

## 점검 명령어

```bash
docker compose ps
docker compose logs -f spring-api
docker compose logs -f nginx
```

