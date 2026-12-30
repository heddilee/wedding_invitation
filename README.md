# 우진 ♥ 해리 모바일 청첩장

정적 HTML 한 장 + Google Apps Script(RSVP) 구성. 서버비 0원, 도메인값만 듭니다.

## 폴더 구조

```
index.html        청첩장 본문 (CSS/JS 포함)
apps-script.gs    RSVP를 구글 시트에 저장하는 스크립트
images/
  cover.jpg       커버 사진 (세로 3:4 권장)
  1.jpg ~ 9.jpg   갤러리 사진
  og.jpg          카톡 공유 썸네일 (1200x630 권장)
audio/
  bgm.mp3         배경음악 (선택)
```

사진은 장당 300~500KB로 압축해서 넣으세요. (squoosh.app 등)

## 채워야 할 곳 (index.html 에서 `TODO` 검색)

- [ ] 인사말
- [ ] 혼주 성함
- [ ] 주소·교통·주차 안내 (홀에 최종 확인)
- [ ] 계좌번호
- [ ] `og:image`, `og:url` 의 `YOUR-DOMAIN`
- [ ] `CONFIG.rsvpEndpoint` (아래 2번)

## 1. 배포 (Cloudflare Pages + 비공개 저장소)

1. GitHub에 **Private** 저장소를 만들고 이 폴더를 push
2. Cloudflare 대시보드 > Workers & Pages > Create > Pages > Connect to Git
3. 저장소 선택, 빌드 설정은 **Framework: None / Build command: 비움 / Output: `/`**
4. 배포되면 `프로젝트명.pages.dev` 주소가 생김
5. 도메인을 샀다면 Custom domains 에서 연결 (HTTPS 자동)

> Git 없이 하려면 Pages > Upload assets 로 폴더를 그대로 드래그해도 됩니다.

## 2. RSVP 연결 (Google Apps Script)

1. 구글 스프레드시트 새로 만들기
2. 확장 프로그램 > Apps Script > `apps-script.gs` 내용 붙여넣기 > 저장
3. 배포 > 새 배포 > 웹 앱 (실행: 나 / 액세스: 모든 사용자)
4. 받은 URL을 `index.html` 의 `CONFIG.rsvpEndpoint` 에 붙여넣기
5. 청첩장에서 한 번 제출해 보고 시트에 줄이 생기는지 확인

> 코드를 수정한 뒤에는 **배포 관리 > 수정 > 새 버전** 으로 다시 배포해야 반영됩니다.

## 3. 링크 받은 사람만 보게 하기

- `<meta name="robots" content="noindex">` 이미 들어 있음 (검색 노출 방지)
- `robots.txt` 로 크롤러 차단 (같이 들어 있음)
- 주소를 추측하기 어렵게: `woojin-haeri.com` 대신 서브도메인·경로에 랜덤 문자열을 섞으면 더 안전
  예) `invite-k7x2.도메인.com`
- 어디에도 링크를 걸지 않고 카톡으로만 전달

## 입장권 콘셉트

- 첫 화면이 결혼식 입장권(ADMIT ONE) 모양이에요.
- 링크 뒤에 `?to=이름` 을 붙이면 입장권 GUEST 칸에 그 이름이 찍히고, 참석 여부 폼에도 이름이 미리 채워져요.
  예) `https://주소/?to=김철수`
- 참석 여부를 보내면 이름·인원과 CONFIRMED 도장이 찍힌 확정 티켓이 나와요.
- 색은 `index.html` 맨 위 `:root` 의 `--navy`, `--accent` 두 줄만 바꾸면 전체가 바뀌어요.

## 4. 배경음악

- `audio/bgm.mp3` 를 넣으면 오른쪽 위에 ♪ 버튼이 생깁니다. (파일이 없으면 버튼이 숨겨져요)
- 모바일 브라우저는 터치 전 소리 재생을 막기 때문에, **첫 터치 때 자동 재생**되도록 해뒀어요.
  ♪ 버튼으로 끄고 켤 수 있고, 다른 앱으로 나가면 멈춥니다.
- 용량은 1~3MB 이하 권장 (128kbps, 2~3분)
- 시판 음원은 공개 웹페이지에 올리면 저작권 문제가 생길 수 있어요.
  YouTube 오디오 보관함, Pixabay Music 같은 무료 음원을 쓰면 안전해요.

- 현재 `bgm.mp3`: "Pop Groove" by ginodada (Pixabay, Pixabay Content License)

## 5. 카카오톡 공유 썸네일이 안 바뀔 때

카카오 개발자 사이트 > 도구 > 공유 디버거 에서 URL 입력 후 **캐시 초기화**
