# 다음 폴더는 초안입니다.

# 자유로운 수정이 가능하며 디자인 요소 많은 수정 예정입니다.

# 기본적으로 첫번째 프로젝트에서 webrtc와 websocket 기능을 가져와 화상회의 기능과 실시간 채팅 기능을 구현했습니다.











# Style guide for dating app

  This is a code bundle for Style guide for dating app. The original project is available at https://www.figma.com/design/SZG1M3PlGdpebhXGPpRndU/Style-guide-for-dating-app.

## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.

## 페이지 구성 요소 (Page Composition)

  이 프로젝트는 실시간 스피드 데이팅 서비스를 위한 웹 애플리케이션으로, 다음과 같은 주요 페이지와 컴포넌트로 구성되어 있습니다.

### 1. 주요 페이지 (Pages)

| 페이지                          | 경로 (Route)         | 설명                                             | 주요 컴포넌트                                                |
|:---------------------------- |:------------------ |:---------------------------------------------- |:------------------------------------------------------ |
| **대시보드 (Dashboard)**         | `/`                | 로그인 후 진입하는 메인 화면으로, 현재 진행 중인 방 목록과 일정을 확인합니다.  | `ActiveRoomCard`, `UpcomingSchedule`, `MatchedHistory` |
| **로그인 (Login)**              | `/login`           | 기존 사용자가 서비스를 이용하기 위해 인증하는 페이지입니다.              | `AuthShell`, `AuthFormFields`                          |
| **회원가입 (Signup)**            | `/signup`          | 신규 사용자가 프로필(닉네임, 소개, 관심사 등)을 설정하고 가입하는 페이지입니다. | `AuthShell`, `AuthFormFields`                          |
| **대기 로비 (Room Lobby)**       | `/lobby/:roomId`   | 세션 시작 전 참여자들이 모여 대화하고 준비 상태를 확인하는 공간입니다.       | `TopNav`, `GroupChat`, `ParticipantList`               |
| **실시간 세션 (Live Video Chat)** | `/session/:roomId` | 실제 1:1 영상 대화가 진행되는 핵심 페이지입니다.                  | `VideoPlayer`, `PrivateChat`, `SessionControls`        |

### 2. 주요 UI 컴포넌트 (Key Components)

- **`TopNav`**: 서비스 전반에서 사용되는 상단 네비게이션 바로, 브랜드 로고, 검색, 사용자 프로필 정보를 포함합니다.

- **`ActiveRoomCard`**: 대시보드에서 실시간으로 진행 중인 방의 정보(제목, 설명, 현재 인원, 태그 등)를 카드 형태로 보여줍니다.

- **`CreateRoomDialog`**: 사용자가 직접 새로운 데이팅 방을 개설할 수 있는 모달 창입니다. (정원, 라운드 시간, 공개 여부 설정 가능)

- **`UpcomingSchedule`**: 앞으로 예정된 소셜 이벤트 및 모임 일정을 리스트 형태로 제공합니다.

- **`MatchedHistory`**: 최근에 매칭되었던 사용자들의 목록과 간략한 프로필을 보여줍니다.

- **`AuthShell`**: 로그인 및 회원가입 페이지에서 일관된 레이아웃(배경 이미지, 히어로 문구 등)을 제공하는 래퍼 컴포넌트입니다.
  
  ### 3. 기능적 특징

- **다국어 지원 (i18n)**: 영어(`en`)와 한국어(`ko`)를 지원하며, `locales` 디렉토리 내의 JSON 파일을 통해 관리됩니다.

- **실시간 통신**: WebRTC 및 WebSocket을 활용하여 실시간 영상 스트리밍과 채팅 기능을 제공합니다.

- **반응형 디자인**: Tailwind CSS와 shadcn/ui를 기반으로 제작되어 다양한 디바이스 환경에 대응합니다.