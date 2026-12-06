/*
 * SkillToMoney - 강좌 목록 및 예약 UI
 * 실제 예약 정보를 저장하려면 README.md의 Google Apps Script 연동 안내를 참고하세요.
 */

const classes = [
  { id: 1, title: "AI 자동화", subtitle: "초보 환영 · 2시간", date: "2026-11-07", price: 35000, seats: 0, capacity: 8, icon: "🤖" },
  { id: 2, title: "숏폼 편집", subtitle: "캡컷 · 3시간", date: "2026-11-14", price: 45000, seats: 1, capacity: 5, icon: "🎬" },
  { id: 3, title: "엑셀 실무", subtitle: "함수 실습", date: "2026-11-21", price: 30000, seats: 3, capacity: 10, icon: "📊" },
  { id: 4, title: "스마트스토어", subtitle: "상세페이지 창업 준비", date: "2026-11-28", price: 40000, seats: 1, capacity: 6, icon: "🛍️" },
  { id: 5, title: "블로그 수익화", subtitle: "애드센스 글쓰기", date: "2026-12-05", price: 38000, seats: 6, capacity: 6, icon: "✍️" }
];

const classGrid = document.getElementById("classGrid");
const countLabel = document.getElementById("classCount");
const availableOnly = document.getElementById("availableOnly");
const emptyState = document.getElementById("emptyState");
const dialog = document.getElementById("reservationDialog");
const reservationForm = document.getElementById("reservationForm");

function formatPrice(value) {
  return `${value.toLocaleString("ko-KR")} 원`;
}

function getStatus(item) {
  if (item.seats <= 0) return { label: "마감", className: "soldout" };
  if (item.seats <= 1) return { label: "마감 임박", className: "soon" };
  return { label: "예약 가능", className: "" };
}

function renderClasses() {
  const visible = classes.filter(item => !availableOnly.checked || item.seats > 0);
  countLabel.textContent = `전체 ${classes.length}개 중 ${visible.length}개 강좌 표시 중`;
  emptyState.hidden = visible.length !== 0;

  classGrid.innerHTML = visible.map(item => {
    const status = getStatus(item);
    const percent = Math.max(0, Math.min(100, (item.seats / item.capacity) * 100));
    return `
      <article class="class-card">
        <div class="card-top">
          <span class="class-icon" aria-hidden="true">${item.icon}</span>
          <span class="status ${status.className}">${status.label}</span>
        </div>
        <p class="class-date">일정: ${item.date}</p>
        <h3>${item.title}</h3>
        <p class="class-subtitle">${item.subtitle}</p>
        <div class="seat-area">
          <div class="seat-heading"><span>좌석 현황</span><b>남은 좌석 ${item.seats}석 / ${item.capacity}명</b></div>
          <div class="seat-track"><span style="width:${percent}%"></span></div>
        </div>
        <div class="card-bottom">
          <div><span class="price-label">수강료</span><strong class="price">${formatPrice(item.price)}</strong></div>
          <button class="card-button" data-reserve="${item.id}" ${item.seats <= 0 ? "disabled" : ""}>
            ${item.seats <= 0 ? "예약 마감" : "예약하기"}
          </button>
        </div>
      </article>`;
  }).join("");
}

function openReservation(classId) {
  const item = classes.find(entry => entry.id === Number(classId));
  if (!item || item.seats <= 0) return;
  document.getElementById("selectedClassId").value = item.id;
  document.getElementById("dialogClassName").textContent = `${item.title} · ${formatPrice(item.price)}`;
  document.getElementById("formFeedback").textContent = "";
  reservationForm.reset();
  document.getElementById("selectedClassId").value = item.id;
  dialog.showModal();
}

classGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-reserve]");
  if (button) openReservation(button.dataset.reserve);
});

availableOnly.addEventListener("change", renderClasses);
document.getElementById("closeDialog").addEventListener("click", () => dialog.close());
document.getElementById("year").textContent = new Date().getFullYear();

reservationForm.addEventListener("submit", async event => {
  event.preventDefault();
  const item = classes.find(entry => entry.id === Number(document.getElementById("selectedClassId").value));
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const feedback = document.getElementById("formFeedback");

  if (!item || !name || !phone) {
    feedback.textContent = "입력 정보를 확인해 주세요.";
    return;
  }

  /*
   * 데모 모드: 서버 URL이 설정되지 않은 경우 브라우저 화면에서만 신청을 확인합니다.
   * 실제 예약 저장은 README의 Apps Script 설정을 완료한 뒤 아래 API_URL을 입력해야 합니다.
   */
  const API_URL = ""; // 예: https://script.google.com/macros/s/배포ID/exec

  if (API_URL) {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        body: JSON.stringify({ classId: item.id, className: item.title, name, phone })
      });
      const result = await response.json();
      if (!result.ok) throw new Error(result.message || "예약 신청에 실패했습니다.");
    } catch (error) {
      feedback.textContent = "신청을 전송하지 못했습니다. 잠시 후 다시 시도해 주세요.";
      return;
    }
  } else {
    // 데모용 화면 상태 업데이트이며 실제 서버/시트에는 저장되지 않습니다.
    item.seats = Math.max(0, item.seats - 1);
    renderClasses();
  }

  feedback.textContent = API_URL
    ? "예약 신청이 접수되었습니다. 안내를 기다려 주세요."
    : "데모 신청이 완료되었습니다. 실제 예약 저장은 관리자 설정이 필요합니다.";
  reservationForm.querySelector("button[type='submit']").disabled = true;
  setTimeout(() => {
    reservationForm.querySelector("button[type='submit']").disabled = false;
    dialog.close();
  }, 1800);
});

renderClasses();
