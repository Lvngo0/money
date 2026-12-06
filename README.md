# 스킬투머니 (SkillToMoney)

배운 기술이 돈이 되는 원데이 클래스 플랫폼입니다. 초보자도 참여할 수 있는 실습 중심 강좌를 소개하고, 강좌별 일정·수강료·잔여 좌석을 확인할 수 있습니다.

**배포 사이트:** https://skilltomoney-app3.vercel.app/

## 주요 기능

- 원데이 클래스 목록 표시
- 강좌별 일정, 소개, 수강료, 정원 및 잔여 좌석 표시
- 예약 가능한 강좌만 필터링
- 강좌별 예약 신청 UI
- 모바일 및 데스크톱 반응형 레이아웃
- Google Apps Script를 통한 Google Sheets 예약 접수 연동 예제

## 포함 파일

| 파일 | 설명 |
| --- | --- |
| `index.html` | 웹페이지 구조 및 한국어 콘텐츠 |
| `style.css` | 모던 미니멀 디자인 및 반응형 스타일 |
| `script.js` | 강좌 데이터, 필터, 예약 모달 및 신청 처리 |
| `google-apps-script.gs` | Google Sheets 예약 접수용 Apps Script 예제 |
| `README.md` | 프로젝트 소개 및 설치 안내 |

## 실행 방법

별도 빌드 도구 없이 정적 웹사이트로 실행할 수 있습니다.

1. 저장소를 다운로드하거나 Clone 합니다.
2. `index.html` 파일을 브라우저에서 엽니다.
3. GitHub Pages 또는 Vercel에 저장소를 연결해 배포할 수 있습니다.

## GitHub Pages 배포

1. GitHub 저장소의 **Settings → Pages**로 이동합니다.
2. **Deploy from a branch**를 선택합니다.
3. Branch를 `main`, 폴더를 `/ (root)`로 설정합니다.
4. Save를 누른 뒤 생성된 Pages 주소를 확인합니다.

## Vercel 배포

1. Vercel에서 **Add New → Project**를 선택합니다.
2. GitHub 저장소를 Import 합니다.
3. Framework Preset은 **Other** 또는 자동 감지를 선택합니다.
4. Build Command와 Output Directory는 비워둔 상태로 배포합니다.

## Google Sheets 예약 저장 연동

현재 `script.js`는 API URL이 비어 있으면 **데모 모드**로 동작합니다. 이 모드에서는 예약 신청이 실제 서버나 스프레드시트에 저장되지 않습니다.

실제 신청을 저장하려면 다음 순서로 설정하세요.

1. Google Sheets에서 스프레드시트를 생성합니다.
2. **확장 프로그램 → Apps Script**를 열고 `google-apps-script.gs`의 코드를 붙여넣습니다.
3. Apps Script를 웹 앱으로 배포합니다.
4. 배포된 웹 앱 URL을 복사합니다.
5. `script.js`에서 아래 값을 설정합니다.

```js
const API_URL = "여기에_배포된_Google_Apps_Script_URL";
```

6. 변경 사항을 GitHub에 Commit하고 Vercel을 다시 배포합니다.

> 개인정보가 포함된 예약 데이터를 수집할 경우, 개인정보 처리방침과 보관·삭제 기준을 마련하세요. 실제 운영 전에는 스팸 방지, 입력값 검증, 중복 신청 제한 및 서버 측 좌석 확인도 추가해야 합니다.

## 기술 스택

- HTML5
- CSS3
- Vanilla JavaScript
- Google Apps Script (선택 연동)
- Google Sheets (선택 저장소)
- GitHub Pages / Vercel 배포

## 참고

강좌명, 일정, 가격 및 잔여 좌석은 `script.js`의 `classes` 배열에서 수정할 수 있습니다. 현재 포함된 강좌 데이터는 웹사이트 화면에서 확인되는 예시 정보이며, 실제 예약 현황과 자동 동기화되는 것은 아닙니다.
