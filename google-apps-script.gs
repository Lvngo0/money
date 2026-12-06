/**
 * SkillToMoney 예약 접수용 Google Apps Script 예제
 *
 * 설정 방법:
 * 1. Google 스프레드시트를 새로 만들고 첫 번째 시트 이름을 "예약"으로 설정합니다.
 * 2. 확장 프로그램 > Apps Script에서 이 코드를 붙여넣습니다.
 * 3. 웹 앱으로 배포하고, 실행 권한은 "나", 액세스 권한은 필요에 맞게 설정합니다.
 * 4. 생성된 웹 앱 URL을 script.js의 API_URL에 입력합니다.
 *
 * 주의: 공개 웹 앱은 스팸 요청에 노출될 수 있습니다. 실제 운영 전 인증/요청 제한을 추가하세요.
 */

const SHEET_NAME = "예약";

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, service: "SkillToMoney Reservation API" }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const classId = String(data.classId || "").trim();
    const className = String(data.className || "").trim();
    const name = String(data.name || "").trim();
    const phone = String(data.phone || "").trim();

    if (!classId || !className || !name || !phone) {
      throw new Error("필수 입력 항목이 누락되었습니다.");
    }

    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = spreadsheet.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = spreadsheet.insertSheet(SHEET_NAME);
      sheet.appendRow(["신청 시간", "강좌 ID", "강좌명", "이름", "연락처", "상태"]);
      sheet.setFrozenRows(1);
    }

    sheet.appendRow([new Date(), classId, className, name, phone, "접수"]);
    return jsonResponse({ ok: true });
  } catch (error) {
    return jsonResponse({ ok: false, message: error.message });
  }
}

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
