/**
 * 청첩장 RSVP 수신용 Google Apps Script
 *
 * 1) '우진 해리 청첩장 RSVP' 스프레드시트에서  확장 프로그램 > Apps Script 를 엽니다.
 *    (RSVP 탭과 인원 합계를 보여주는 '요약' 탭이 이미 만들어져 있어요)
 * 2) 이 코드를 전부 붙여넣고 저장합니다.
 * 3) 배포 > 새 배포 > 유형: 웹 앱
 *      - 실행 계정: 나
 *      - 액세스 권한: 모든 사용자
 * 4) 나오는 웹 앱 URL을 index.html 의 CONFIG.rsvpEndpoint 에 붙여넣습니다.
 *
 * 응답은 'RSVP' 시트에 한 줄씩 쌓입니다.
 */

const SHEET_NAME = 'RSVP';
const HEADERS = ['제출시각', '구분', '성함', '참석여부', '인원', '식사', '메시지'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(10000);
  try {
    const p = (e && e.parameter) || {};

    // 기본 검증 (빈 값·과도한 길이 차단)
    const name = clean_(p.name, 30);
    if (!name) return json_({ ok: false, error: 'name required' });

    const sheet = getSheet_();
    sheet.appendRow([
      new Date(),
      clean_(p.side, 10),
      name,
      clean_(p.attend, 10),
      Number(clean_(p.count, 5)) || 0,   // 숫자로 저장해야 '요약' 탭 합계가 계산돼요
      clean_(p.meal, 10),
      clean_(p.message, 300)
    ]);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// 브라우저로 URL을 열었을 때 동작 확인용
function doGet() {
  return json_({ ok: true, message: 'RSVP endpoint is running' });
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// 수식 주입(=, +, -, @로 시작) 방지 + 길이 제한
function clean_(v, max) {
  let s = String(v == null ? '' : v).trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
