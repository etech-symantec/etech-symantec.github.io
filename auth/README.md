# 이테크시스템 통합 계정 관리

MA → PostgreSQL 최초 1회 이관 후에는 MA에 연결하지 않는다. 브라우저에서 data.json을 읽고 users의 id, name, pwHash, pwSalt, pwIterations, isAdmin만 중앙 서버에 보낸다. 원본 파일을 변경하지 않는다. 기존 ID와 비밀번호를 유지한다. 같은 브라우저 프로필에서 MA, Case, ELK, Jandi Search의 계정 로그인을 공유한다.

## 1. 중앙 서버

1. Vercel에서 etech-symantec/etech-symantec.github.io 저장소를 새 프로젝트로 가져온다. 프로젝트명 예시는 etech-auth, Root Directory는 auth, Framework는 Other, Build Command는 비우고 Output Directory는 기본 public을 사용한다. 기존 GitHub Pages는 그대로 유지한다.
2. Vercel Marketplace의 Neon Postgres 등 전용 PostgreSQL DB를 준비한다. Production에만 연결한다. DATABASE_URL에 TLS가 적용된 풀링 연결 문자열을 지정한다. 전용 DB에서 테이블 생성과 읽기·쓰기 권한이 필요하다. 테이블은 첫 요청에서 자동 생성된다. Preview와 테스트는 별도 DB와 키를 사용한다.
3. Windows PowerShell에서 아래 코드를 로컬로 한 번 실행한다. 결과는 비밀번호 관리 도구에 보관한다. GitHub에 올리거나 채팅에 붙이지 않는다.

~~~powershell
$rng = [Security.Cryptography.RandomNumberGenerator]::Create()
foreach ($key in 'IMPORT_SECRET','CLIENT_MA','CLIENT_CASE','CLIENT_ELK','CLIENT_JANDI') {
  $bytes = New-Object byte[] 32
  $rng.GetBytes($bytes)
  "$key=" + [BitConverter]::ToString($bytes).Replace('-','').ToLowerInvariant()
}
$rng.Dispose()
~~~

4. Settings → Environment Variables에서 위 5개와 DATABASE_URL을 Production에 넣고 배포한다. 이전 MA_READ_TOKEN, ACCOUNT_SECRET, ALLOW_*는 사용하지 않는다. 이전 전용 토큰은 다른 용도가 없으면 폐기한다. 운영 도메인에서 /api/account에 POST 요청이 가능해야 한다. Vercel 인증이 필요한 임시 배포 주소는 연결하지 않는다. 방화벽에서 중앙 /api/account와 각 서비스 /_account/callback, /_account/list에 적절한 요청 제한을 적용한다. 중앙 API는 각 서비스의 세션 확인에도 사용되므로 서비스 호출량을 고려한다.
5. 반드시 신뢰하는 Vercel 운영 도메인의 /admin을 사용한다. github.io의 정적 페이지에서 파일을 열지 않는다.

## 2. 최초 이관

1. MA 가입·암호 변경을 잠시 중단한다. 원본 data.json을 백업하고 신뢰할 수 있는 최신 버전인지 확인한다. 비밀번호 없는 사용자, 중복 이름과 ID, 관리자가 없는 경우는 먼저 MA에서 정리한다.
2. 중앙 /admin → 최초 설정 → 최신 data.json 선택 → 기존 MA 관리자 중 통합 관리자 1명 지정 → IMPORT_SECRET 입력 → 계정 이관. 트랜잭션 실패 시 전체 취소된다. 성공 후 재실행할 수 없다.
3. 지정한 관리자의 기존 이름과 비밀번호로 로그인한다. 계정 수와 MA 마스터 권한을 확인한다. 초기 허용 서비스는 MA뿐이다. 사용자별 수정에서 Case, ELK, Jandi Search 접근을 지정한다. 통합 관리자는 모든 계정을 편집할 수 있으므로 소수만 지정한다. 개인 비밀번호 변경은 /admin의 내 비밀번호 변경에서 한다.
4. IMPORT_SECRET을 삭제하고 중앙 서버를 재배포한다. 구버전 배포의 접근을 제한하고 DB 백업과 복구 수단을 확보한다. 운영 전 계정별 비밀번호 변경을 권장한다. MA 원본과 Git 이력에는 이전 해시가 남으므로 읽기 권한을 제한한다. MA의 users는 이전 기록이며 계정 관리에 사용하지 않는다. 이전 MA 코드로 되돌리면 신규 계정/변경 비밀번호가 반영되지 않는다.

## 3. 각 서비스

공통으로 ETECH_AUTH_URL=https://실제-중앙-도메인/api/account 를 설정한다. ETECH_CLIENT_KEY에는 다음 키의 실제 값을 지정한다.

| 프로젝트 | 키 |
|---|---|
| Etech-SSE/jandi-search | CLIENT_JANDI |
| etech-2026-shin/case | CLIENT_CASE |
| etech-symantec/elk | CLIENT_ELK |
| etech-2021-shin/ma | CLIENT_MA |

프로젝트별 최신 코드를 재배포한다. MA는 GitHub Actions의 Deploy code changes to Vercel 워크플로를 확인한다. 원래 설정이 없던 프로젝트에서는 두 변수가 모두 없으면 기존 방식이 유지되며 Jandi 웹 검색은 공개 상태다. 하나만 설정하면 오류가 발생한다. 중앙 장애 시 잠금을 해제하지 않는다. 과거 배포 URL과 별도 정적 호스팅도 점검한다.

- Jandi부터 시크릿 창에서 비로그인 API 차단, 허용 및 미허용 계정, /_account/me, 로그아웃, 잔디 웹훅 및 인덱싱을 확인한다. Case 공유 링크와 기존 복호화, ELK 설치와 업데이트 및 마법사 잠금, MA 마스터 잠금과 작성자 표시를 확인한다.
- 이후 계정/권한 변경에는 재배포가 필요 없다. 사용자 편집·삭제·강제 로그아웃이나 비밀번호 변경 시 모든 서비스의 해당 세션이 만료된다. 기존 화면은 다음 인증 요청부터 차단된다. 앱 세션 72시간, 관리 및 개인 설정 세션 1시간. 계정별 5분간 10회 초과 로그인 시도는 일시 제한된다. 로그인 횟수는 이관 이후 성공한 모든 서비스와 관리 화면 로그인의 합계다. 활동 이력은 최근 100건을 표시한다.
- 신규 서비스는 관리자 화면에서 영문 소문자 코드와 표시 이름을 등록한다. 중앙 서버에 CLIENT_대문자코드 키를 등록하고 신규 앱에는 client.template의 __APP__을 코드로 치환한 middleware.js와 @vercel/functions 의존성, 위 두 환경변수를 설정한 뒤 양쪽을 재배포한다. 자동화 예외는 서비스별로 검토한다.
- 로컬 검증은 auth 폴더에서 npm ci 후 npm test로 실행한다. 테스트 DB는 메모리에서만 동작한다.

## 4. 서비스 간 단일 로그인

중앙 서버를 먼저 배포하고 네 앱을 배포한다. 최초 요청 시 et_sessions.parent와 et_flows가 자동 생성된다. 기존 DB 계정에 테이블 변경 권한이 필요하다. 재이관하지 않는다. 기존 서비스 전용 로그인은 자동 변환되지 않는다. 기존 세션이 남아 있다면 서비스별로 로그아웃하고 한 번 다시 로그인한다.

네 서비스의 ETECH_AUTH_URL은 동일한 중앙 운영 도메인의 /api/account를 사용한다. 아래 주소는 기본값이다. 다른 주소 사용 시 중앙 프로젝트에 해당 환경변수만 추가하고 재배포한다. 경로나 마지막 슬래시 없이 정확한 HTTPS origin을 입력한다. 운영과 별도의 Preview 환경에는 별도 키와 DB를 사용한다.

| 선택 환경변수 | 기본값 |
|---|---|
| SSO_ORIGIN_MA | https://etech-sym-ma.vercel.app |
| SSO_ORIGIN_CASE | https://etech-sym-case.vercel.app |
| SSO_ORIGIN_ELK | https://etech-elk.vercel.app |
| SSO_ORIGIN_JANDI | https://jandi-search.vercel.app |

브라우저는 중앙 /sso.html을 경유하여 기존 로그인과 서비스 권한을 확인한다. 인증 요청은 10분, 발급된 일회용 코드는 60초 유효하다. 최초 로그인부터 최대 72시간이며 서비스 이동 시 만료 시각은 연장되지 않는다. 어느 앱에서든 로그아웃 시 해당 브라우저의 연결 세션이 모두 종료된다. 열린 탭은 다음 인증 요청부터 적용된다. /admin 및 개인 설정은 별도 인증을 유지한다. MA 마스터, Case 복호화, ELK 마법사 잠금도 별도이다.
