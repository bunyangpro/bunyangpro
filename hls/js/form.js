const inquiry = {
  visit: ["방문예약", "모델하우스 방문예약", "성함과 연락처를 남겨주시면 방문 가능 일정과 위치를 안내합니다.", "방문예약 신청하기"],
  unit: ["동·호수 상담", "어떤 동·호수가 궁금하세요?", "관심 있는 주택형을 알려주시면 동 배치와 상담 가능한 세대를 함께 안내합니다.", "동·호수 상담 신청하기"]
};
const booking = document.querySelector("#section2");
const popupForm = booking.querySelector("form");
function setIntent(key) {
  const [kind, title, intro, action] = inquiry[key];
  popupForm.elements.kind.value = kind;
  booking.querySelector("h2").textContent = title;
  booking.querySelector("#booking-intro").textContent = intro;
  popupForm.querySelector("[type=submit]").textContent = action;
  for (const tab of booking.querySelectorAll("[data-tab]")) {
    tab.setAttribute("aria-pressed", String(tab.dataset.tab === key));
  }
}
for (const link of document.querySelectorAll('a[href="#section2"]')) {
  link.addEventListener("click", event => {
    event.preventDefault();
    setIntent(link.dataset.intent || "visit");
    if (!booking.open) booking.showModal();
  });
}
for (const tab of booking.querySelectorAll("[data-tab]")) {
  tab.addEventListener("click", () => setIntent(tab.dataset.tab));
}
booking.querySelector(".close-dialog").addEventListener("click", () => booking.close());
booking.addEventListener("click", event => {
  if (event.target !== booking) return;
  const rect = booking.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) booking.close();
});
if (location.hash === "#section2") booking.showModal();

const today = new Date();
const localDate = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, "0"), String(today.getDate()).padStart(2, "0")].join("-");
for (const form of document.querySelectorAll(".reservation-form")) {
  const fields = form.elements;
  fields.visitDate.min = localDate;
  if (fields.kind.tagName === "SELECT") {
    fields.kind.addEventListener("change", () => {
      form.querySelector("[type=submit]").textContent = fields.kind.value + " 신청하기";
    });
  }
  fields.phone.addEventListener("input", () => {
    const digits = fields.phone.value.replace(/\D/g, "").slice(0, 11);
    fields.phone.value = [digits.slice(0, 3), digits.slice(3, 7), digits.slice(7)].filter(Boolean).join("-");
  });
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const button = form.querySelector("[type=submit]");
    if (button.disabled) return;
    button.disabled = true;
    const feedback = form.querySelector(".form-feedback");
    feedback.textContent = "요청을 전송하고 있습니다.";
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        credentials: "omit"
      });
      if (!response.ok || (await response.text()).trim() !== "success") {
        throw new Error("Reservation was not confirmed");
      }
      location.assign(new URL("./complete/index.html", document.baseURI));
    } catch {
      feedback.textContent = "접수 결과를 확인하지 못했습니다. 접수 확인은 1800-1884로 문의해 주세요.";
      button.disabled = false;
    }
  });
}
