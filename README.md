# ORBITA AIR (오르비타 항공)

> 지구의 궤도를 넘어, 달로

달 여행을 주제로 한 가상 항공사 브랜드 사이트입니다.

---

## 1. 주제 · 브랜드명 · 타깃

- 주제: 기업·서비스 (달 여행 가상 항공사)
- 브랜드명: ORBITA AIR (오르비타 항공)
- 타깃: 우주 여행을 꿈꾸는 사람들, 그리고 특별한 경험을 원하는 여행객
- 브랜드 분위기: 신비롭고 고급스럽고 미래적인
- 노선: 현재 지구 → 달 / 추후 지구 → 화성

---

## 2. 페이지 구성

### 공통 (index.html, contact.html)

- 헤더: 로고 / 메뉴 / 언어 버튼 / 다크모드 토글 / 로그인·회원가입 / 햄버거 메뉴(모바일)
- 푸터

### 메인 페이지 (index.html)

- 섹션 1. 히어로
  - 레이아웃: 전체 폭 배경 이미지 + 중앙 텍스트
  - 내용: 슬로건, 배경 이미지(달), 항공권 검색 박스
  - 검색 박스 항목: 출발지(지구로 고정) / 도착지(콤보박스, 화성은 준비 중으로 선택 불가) / 출발일 / 귀환일 / 인원수 / 검색 버튼
- 섹션 2. 배너 슬라이더
  - 레이아웃: 좌우로 넘어가는 배너 슬라이더 (2장)
  - 슬라이드 1: 노선 · 여행 안내
  - 슬라이드 2: 화성 노선 Coming Soon
- 섹션 3. 이용 안내
  - 레이아웃: 카드 그리드 (정사각형 카드 4개)
  - 카드: 공지사항 / 탑승 준비 안내 / 여행자 보험 / 굿즈샵
- 섹션 4. 승객 후기
  - 레이아웃: 인용문 3개, 큰 따옴표 장식과 세로 구분선(모바일은 가로선)
  - 후기 더보기 버튼
- 플로팅 문의 버튼: 화면 오른쪽 하단에 고정된 원형 버튼, 클릭 시 contact.html로 이동

### 문의하기 페이지 (contact.html)

- 입력 항목: 이름 / 전화번호 / 이메일 / 사진 첨부 / 문의 내용
- 필수 항목: 이름, 이메일, 문의 내용 (전화번호, 사진 첨부는 선택)
- 형식 검사: 이메일, 전화번호
- 제출 시 검증을 통과하면 성공 모달 표시

---

## 3. 사용할 라이브러리와 이유

- Swiper
  - 사용 위치: 메인 페이지 섹션 2 배너 슬라이더
  - 이유: 자동 넘김, 좌우 화살표, 반복 재생(loop) 구현
- Flatpickr
  - 사용 위치: 메인 페이지 검색 박스의 출발일, 귀환일 선택
  - 이유: 출발일 및 귀환일 선택 시 지난 날짜 막기(minDate) 필요, 디자인 통일(어두운 히어로 배경에 맞춰 다크 테마 적용)

---

## 4. 필수 요건 배치 계획

- 반응형 (두 페이지 모두 적용)
  - 모바일 / 태블릿 / PC 화면에 맞게 레이아웃 조절 (중단점 767px, 1439px, 데스크톱 퍼스트)
  - 헤더: PC는 가로 메뉴, 모바일은 햄버거 버튼 + 세로 메뉴로 전환
  - 검색 박스: PC 가로 한 줄 → 태블릿 2줄 → 모바일 1열
  - 카드 그리드: PC 4열 → 태블릿 4열 → 모바일 2열
- 다크모드 (두 페이지 모두 적용)
  - 헤더에 토글 버튼 배치, 클릭 시 페이지 전체 색상 전환
  - CSS 변수로 색을 정의하고 .dark 클래스에서 값만 교체
  - 새로고침 시 초기화 허용
- 모달
  - 문의하기 페이지에서 검증을 통과하면 성공 모달 표시
  - 확인 버튼 또는 × 버튼을 누르면 모달 닫힘
- 폼 에러 확인
  - 필수 입력 3개: 이름, 이메일, 문의 내용
  - 이메일, 전화번호 형식 검사
  - 잘못 입력되거나 비어 있는 칸 바로 아래에 에러 메시지 표시
- 라이브러리
  - Swiper(배너 슬라이더), Flatpickr(날짜 선택)

---

## 5. 참고 사항

- 모양만 있고 동작하지 않는 요소: 로그인·회원가입 버튼, 언어 버튼, 항공권 검색 버튼, 후기 더보기 버튼
- 아이콘: Google Material Symbols
- 이미지 출처: Unsplash
  - hero.jpg: 원본 그대로 사용
  - moon.png, mars.png: Unsplash 원본을 AI(ChatGPT)로 편집해 사용

---

## 6. 코드 설명

### 문항 1. JavaScript: 다크모드 토글 흐름

#### 1. 이벤트 대상 요소 (HTML)

`index.html`과 `contact.html` 두 파일의 헤더에 `id`가 `theme`인 다크모드 버튼이 있습니다.
```html
<button type="button" id="theme" aria-label="다크모드">
  <span class="material-symbols-outlined">dark_mode</span>
</button>
```
두 파일 모두 `common.js`를 `body` 최하단에서 연결해, HTML 요소가 모두 만들어진 뒤에 JS가 실행되도록 했습니다.
```html
<script src="js/common.js"></script>
```

#### 2. 이벤트 연결과 함수 실행 (JS, `js/common.js`)

```js
const themeBtn = document.querySelector('#theme');

themeBtn.addEventListener('click', function() {
  document.body.classList.toggle('dark');
});
```
1. id가 `theme`인 다크모드 버튼을 찾아 `themeBtn` 변수에 저장합니다.
2. `addEventListener`로 `themeBtn`에 `click` 이벤트를 연결하고, 클릭할 때마다 `function()` 함수를 실행합니다.
3. 이 함수는 `classList.toggle('dark')`로 `body`에 `dark` 클래스가 없으면 추가하고, 있으면 제거합니다.

#### 3. 클래스 변화

- 처음 상태: `<body>` (클래스 없음) → 라이트 모드
- 한 번 클릭: `<body class="dark">` → 다크 모드
- 다시 클릭: `<body>` → 라이트 모드

#### 4. 색이 바뀌는 원리 (CSS, `css/common.css`)

```css
:root {
  --bg: #f4f6fb;
  --text: #0f172a;
  --primary: #3b3f8f;
  --header-bg: #ffffff;
  --border: #d9deea;
}

.dark {
  --bg: #0b1020;
  --text: #e8ecf8;
  --primary: #c9b27c;
  --header-bg: #111936;
  --border: #26305a;
}

body {
  background: var(--bg);
  color: var(--text);
  transition: background 0.3s, color 0.3s;
}
```
1. `:root`에 라이트 모드 색을 CSS 변수로 정의했습니다.
2. `.dark`에 같은 이름의 변수를 다크 모드 색으로 다시 정의했습니다.
3. `body`, 헤더, 카드, 버튼 등에 색을 직접 쓰는 게 아니라 `var(--bg)`, `var(--text)`처럼 변수로 사용합니다.
4. JS가 `body`에 `dark` 클래스를 붙이면 `.dark`의 변수 값이 `body`와 그 안의 모든 요소에 적용되어, 페이지 전체 색상을 한 번에 전환할 수 있습니다.
5. 클래스가 제거되면 다시 `:root` 값이 적용되어 라이트 모드로 돌아갑니다.
6. `transition`으로 배경색과 글자색이 0.3초 동안 부드럽게 바뀌도록 하였습니다.

### 문항 2. HTML+CSS: 반응형 영역 설명

#### 1. HTML 구조

`index.html`과 `contact.html` 두 파일 공통으로 아래 구조의 헤더가 있습니다.
(`contact.html`의 메뉴 링크는 `index.html#route`처럼 메인 페이지 주소를 포함합니다.)

```html
<header>
  <a href="index.html" class="logo">ORBITA AIR</a>
  <nav>
    <ul class="menu">
      <li><a href="#route">노선 안내</a></li>
      <li><a href="#guide">이용 안내</a></li>
      <li><a href="#review">승객 후기</a></li>
      <li><a href="contact.html">문의하기</a></li>
    </ul>
  </nav>
  <div class="header-btns"> (언어, 다크모드, 로그인, 회원가입 버튼) </div>
  <button type="button" aria-label="메뉴 열기" class="hamburger">☰</button>
</header>
```
header 안에 로고, 메뉴, 햄버거 버튼 등이 형제 요소로 있습니다.
메뉴는 같은 `nav`를 화면 크기에 따라 숨기거나 보여 줍니다.

#### 2. 미디어쿼리 조건

- 파일: `css/common.css`
- 조건: `@media (max-width: 767px)` → 화면 너비 767px 이하(모바일)에서 적용합니다.
- 방식: 기본 규칙은 PC 기준으로 작성하고, 미디어쿼리에서는 바뀌는 속성을 덮어씁니다.

#### 3. 바뀌는 CSS 속성

(설명을 위해 README에만 주석을 추가했습니다.)
```css
.hamburger {
  display: none;
  font-size: 24px;
  color: var(--text);
}

@media (max-width: 767px) {
  header {
    flex-wrap: wrap; /* 한 줄에 다 안 들어가면 다음 줄로 */
    padding: 12px 16px; /* 좁은 화면에 맞게 여백 축소 */
  }

  .hamburger { /* 버튼 묶음 다음 줄의 오른쪽 끝에 배치 */
    display: block; /* 햄버거 버튼 표시 */
    order: 3;
    width: 100%;
    text-align: right;
  }

  nav { /* 헤더의 맨 아래 줄 전체 차지 */
    display: none; /* 가로 메뉴 숨기기 */
    order: 4;
    width: 100%;
  }

  header.open nav {
    display: block; /* `open` 클래스가 붙으면 메뉴가 다시 나타나도록 */
  }

  .menu { /* 세로 메뉴 간격 축소 */
    flex-direction: column; /* 메뉴를 가로에서 세로로 바꿈 */
    gap: 12px;
    padding: 16px 0;
  }
}
```
`.hamburger`의 글자 크기와 색은 기본 규칙에 미리 정해 두고, 미디어쿼리에서는 화면 크기에 따라 바뀌는 `display`만 변경했습니다.

#### 4. 화면 변화

- PC, 태블릿 (768px 이상): 로고, 가로 메뉴, 버튼 묶음이 한 줄에 나란히 보이고 햄버거 버튼은 숨겨집니다.
- 모바일 (767px 이하): `nav`가 `display: none`이 되어 가로 메뉴가 사라지고, `.hamburger`가 `display: block`이 되어 로고와 버튼 묶음 아래 줄 오른쪽에 햄버거 버튼이 나타납니다.
- 햄버거 클릭 시: `js/common.js`의 아래 코드가 `header`에 `open` 클래스를 붙이고 뗍니다. `open`이 붙으면 `header.open nav` 규칙으로 `nav`가 `display: block` 되는데, `width: 100%`와 `flex-wrap: wrap` 때문에 헤더 맨 아래 줄에 메뉴가 펼쳐지게 됩니다. 여기서 `.menu`의 `flex-direction`이 `column`이라 메뉴는 세로가 됩니다.
```js
hamburger.addEventListener('click', function() {
  header.classList.toggle('open');
});
```