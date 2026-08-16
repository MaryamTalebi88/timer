const $ = (id) => document.getElementById(id);
const fields = { days: $("days"), hours: $("hours"), minutes: $("minutes"), seconds: $("seconds") };
const dateInput = $("dateInput");
const timeInput = $("timeInput");
const status = $("status");
const targetLabel = $("targetLabel");
let targetTime = null;

const latin = (value) => new Intl.NumberFormat("en-US", { minimumIntegerDigits: 2, useGrouping: false }).format(value);
const persian = (value) => new Intl.NumberFormat("fa-IR").format(Math.max(0, Math.floor(value)));
function setInputs(date) {
  const pad = (v) => String(v).padStart(2, "0");
  dateInput.value = `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())}`;
  timeInput.value = `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
function render() {
  if (!targetTime) return;
  let remaining = targetTime - Date.now();
  if (remaining <= 0) {
    remaining = 0;
    status.textContent = "زمان هدف رسیده است.";
    status.classList.add("done");
  } else {
    status.textContent = "شمارش‌گر با ساعت دستگاه شما همگام است.";
    status.classList.remove("done");
  }
  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  fields.days.textContent = latin(days); fields.hours.textContent = latin(hours);
  fields.minutes.textContent = latin(minutes); fields.seconds.textContent = latin(seconds);
  $("totalDays").textContent = persian(remaining / 86400000);
  $("totalHours").textContent = persian(remaining / 3600000);
  $("totalMinutes").textContent = persian(remaining / 60000);
  $("totalSeconds").textContent = persian(totalSeconds);
}
function startTimer() {
  if (!dateInput.value || !timeInput.value) { status.textContent = "لطفاً تاریخ و ساعت هدف را وارد کن."; status.classList.add("done"); return; }
  targetTime = new Date(`${dateInput.value}T${timeInput.value}`).getTime();
  const labelDate = new Intl.DateTimeFormat("fa-IR", { dateStyle:"medium", timeStyle:"short" }).format(new Date(targetTime));
  targetLabel.textContent = labelDate;
  render();
}
$("startButton").addEventListener("click", startTimer);
document.querySelectorAll("[data-offset]").forEach(button => button.addEventListener("click", () => { const target = new Date(Date.now() + Number(button.dataset.offset)); setInputs(target); startTimer(); }));
const defaultTarget = new Date(Date.now() + 86400000); setInputs(defaultTarget); startTimer();
setInterval(render, 250);
