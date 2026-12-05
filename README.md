# 괜찮아의 여러 가지 뜻

2026년 2학기 감성컴퓨팅 종강 웹툰입니다. 민서, 준호, 소연이 표정·문장·목소리를 읽는 기술을 직접 시험하며 한 학기를 보냅니다. 1화부터 13화까지 총 101컷입니다. 1~7주차와 9~14주차 교안 25개를 각 주차의 회차에 연결했습니다.

## 읽기와 강의실 시연

- `index.html`에서 **1화부터 보기**를 누르거나 회차를 고릅니다. 마지막 컷까지 읽은 상태는 같은 브라우저의 localStorage에 저장됩니다.
- 뷰어 상단의 **프레젠테이션 모드**를 누릅니다. 왼쪽·위 방향키로 이전 컷, 오른쪽·아래 방향키로 다음 컷으로 이동합니다. Esc를 누르면 세로 읽기로 돌아갑니다.
- 각 회차 끝의 **이 회차의 교안**에서 바탕이 된 자료 제목을 볼 수 있습니다. 예전에 공유한 회차 링크도 같은 이야기를 엽니다.
- 종강 시연은 **1화 1컷 → 8화 5컷 → 12화 6컷 → 13화 6컷**을 순서대로 보면 됩니다. 첫날의 대화, 웹캠 표정 실습, 배경음에 따른 분석 변화, 종강 날의 대화를 잇는 장면입니다.

## GitHub Pages 배포 · 5단계

1. **저장소 만들기**  
   GitHub에서 **New repository**를 눌러 공개 저장소를 만듭니다. 예시 이름은 `affective-webtoon`입니다.
2. **파일 업로드**  
   배포 ZIP을 풀고 `index.html`, `viewer.html`, `css`, `js`, `data`, `assets`, `README.md`를 저장소 최상위에 올려 `main` 브랜치에 커밋합니다. 빈 저장소에서는 **uploading an existing file**, 기존 파일이 있는 저장소에서는 **Add file → Upload files**를 선택합니다. 업로드한 화면에서 `index.html`이 최상위에 보이는지 확인합니다.
3. **Pages 설정**  
   저장소의 **Settings → Pages → Build and deployment**에서 **Deploy from a branch**를 고릅니다. 브랜치는 **main**, 폴더는 **/ (root)**로 설정하고 **Save**를 누릅니다.
4. **공개 주소 확인**  
   Pages 배포가 완료되면 같은 설정 화면의 **Visit site**를 엽니다. 예시 주소는 `https://<GitHub 아이디>.github.io/affective-webtoon/`입니다.
5. **학생에게 공유하기 전 확인**  
   로그인하지 않은 브라우저와 스마트폰에서 공개 주소를 엽니다. 1화와 13화의 이미지, 회차 이동, 마지막 컷의 읽음 표시를 확인합니다. 강의실 PC에서는 프레젠테이션 모드의 방향키를 시험합니다.

## 로컬 확인

아래 명령을 프로젝트 폴더에서 실행하고 `http://localhost:3000/`을 엽니다. Node 패키지 설치나 빌드 과정은 없습니다.

```sh
python3 -m http.server 3000
```

## 파일 구조

```text
index.html
viewer.html
css/
  style.css
js/
  common.js
  index.js
  viewer.js
data/
  episodes.js
assets/
  images/
    cover.webp
    ep01/
      thumb.webp
      panel_01.png … panel_07.png
    …
    ep13/
      thumb.webp
      panel_01.png … panel_06.png
README.md
```

`data/episodes.js`에서 제목, 키워드, 썸네일, 대체 텍스트, 대사와 나레이션을 관리합니다. 각 컷을 글자 없는 PNG로 저장하고 HTML/CSS가 대사를 표시합니다. 강의자료를 바탕으로 수업 장면과 프로젝트를 각색했습니다.
