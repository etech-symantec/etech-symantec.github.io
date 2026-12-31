# 공통 계정 인증

GitHub Pages에는 공개 가능한 코드만 둔다. 이 저장소의 auth 폴더를 Root Directory로 지정한 별도 Vercel 프로젝트(Other, 빌드 명령 없음)에서 api/account.mjs를 실행한다. GitHub Pages 주소는 인증 API가 아니다. 실제 데이터, 키, .env는 커밋하지 않는다.

## 중앙 서버 환경변수

- MA_READ_TOKEN 은 etech-2021-shin/ma 한 곳에만 Contents 읽기 권한을 부여한 토큰이다.
- ACCOUNT_SECRET 및 CLIENT_MA, CLIENT_CASE, CLIENT_ELK, CLIENT_JANDI는 각각 별개로 생성한다. 각 값은 openssl rand -hex 32 등으로 생성한다.
- ALLOW_CASE, ALLOW_ELK, ALLOW_JANDI에는 MA data.json의 users[].id 중 승인한 값만 쉼표로 구분해 넣는다. 빈 값은 모두 차단한다. MA 자체는 비밀번호가 있는 기존 계정을 허용한다. 신규 계정은 MA 전환 전에 등록한다. 전환 후에는 기존 가입 화면도 인증 뒤에 위치한다.
- main의 data.json에서 users를 읽는다. 변경과 삭제 반영은 인스턴스 캐시 기준 최대 30초다. 앱별 세션은 최대 72시간이며 단일 로그인(SSO)은 제공하지 않는다.
- 운영 전 MA data.json과 직접 저장 경로의 접근 권한을 확인한다. 기존 MA의 브라우저 기반 동기화 권한으로 users를 임의로 바꿀 수 있는 사용자는 인증 관리자로 간주해야 한다. 신뢰할 수 없는 사용자가 쓰기 가능한 환경에서는 먼저 계정 저장소를 별도 보호한다.

## 각 서비스 배포

1. 각 프로젝트에서 ETECH_AUTH_URL에 중앙 서버의 https://<인증 도메인>/api/account 전체 주소를 넣고 ETECH_CLIENT_KEY에는 서버의 해당 CLIENT_* 값만 넣는다. 클라이언트에 공개되는 변수명은 쓰지 않는다.
2. Preview에 먼저 배포한다. 두 변수가 모두 없으면 이전 방식이 유지된다. 하나만 설정하거나 인증 서버에 오류가 있으면 보호 경로를 차단한다. Vercel Firewall에서 /_account/login 과 /_account/list에 IP별 요청 제한을 설정한다. 서버의 실패 카운터는 인스턴스별이다.
3. 비로그인 상태에서 검색 API 차단, 로그인과 /_account/me, /_account/signout, 권한 철회, Case 복호화 및 공유 링크, ELK 설치와 업데이트, 잔디 웹훅 및 재색인을 확인한 다음 운영에 적용한다. 기존 공개 배포 URL도 점검한다.
4. 기존 Case 데이터 키, MA 마스터 잠금, ELK 마법사 암호는 유지한다. 잔디 웹훅과 인덱싱 API는 기존 자체 인증을 유지한다. ELK 배포 파일과 Case 공유 경로도 별도 유지한다.
5. middleware.js는 client.template에서 __APP__을 ma, case, elk, jandi로 치환해 각 저장소에 배포한다. 인증 로직은 중앙 API에서 갱신한다. 클라이언트 변경은 재배포한다.
