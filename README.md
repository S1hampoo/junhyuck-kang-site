# junhyuck-kang.com

강준혁 포트폴리오 사이트. 빌드 과정 없는 정적 사이트라 이 폴더를 그대로 GitHub Pages에 올리면 돼요.

## 구성
- `content.xlsx` — **사이트 내용 전부 (작업 목록, 사진·영상, 카테고리). 수정은 여기서만 하면 돼요.** 사용법은 엑셀 첫 시트에 있어요.
- `media/` — 웹용으로 줄인 사진·영상 (`media/thumbs/` = 목록 카드 썸네일)
- `index.html`, `style.css`, `app.js` — 화면 (사이트가 열릴 때 content.xlsx를 읽어서 그려요)
- `data.js` — 내 컴퓨터에서 index.html을 바로 열 때만 쓰는 예비 데이터
- `YOUTUBE_업로드_목록.md` — 유튜브로 뺀 긴 영상 10개

## 올리는 법 (GitHub Desktop)
1. GitHub에서 새 저장소 만들기 (Public)
2. GitHub Desktop → File → Clone repository → 방금 만든 저장소
3. 이 폴더 안의 파일 전부를 클론한 폴더에 복사 → Commit → Push
4. 저장소 Settings → Pages → Source: `Deploy from a branch`, Branch: `main` / `(root)` → Save
5. 몇 분 뒤 `https://<아이디>.github.io/<저장소이름>/` 에서 확인

## 도메인 연결
1. Settings → Pages → Custom domain 에 `www.junhyuck-kang.com` 입력 → Save (저장소에 CNAME 파일이 자동으로 생겨요)
2. 도메인 업체 DNS 설정
   - `www` → CNAME → `<아이디>.github.io`
   - 루트(`@`) → A 레코드 4개: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
3. 연결되면 Pages 설정에서 `Enforce HTTPS` 체크

## 수정할 곳
전부 `content.xlsx`에서 해요.
- 작업 추가·숨기기·순서: `작업` 시트
- 사진·영상 추가, 섹션 정리, 유튜브 링크: `미디어` 시트 (노란 줄 = 유튜브 링크 비어 있음)
- 다운로드 버튼: `작업` 시트의 `다운로드 링크`. 빌드 zip은 100MB가 넘어서 저장소에 못 넣으니 GitHub Releases에 올리고 그 주소를 넣어요.
- 이메일·학력·전시 이력: `index.html`의 About 부분 `[ ]` 칸

## 내 컴퓨터에서 미리보기
index.html을 더블클릭하면 브라우저 보안 때문에 엑셀을 못 읽고 `data.js` 내용이 보여요. 엑셀 수정 결과는 GitHub에 올린 뒤 사이트에서 확인하세요. (VS Code의 Live Server 확장을 쓰면 내 컴퓨터에서도 엑셀 기준으로 볼 수 있어요.)
