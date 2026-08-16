const daysInput = document.getElementById('days');
const hoursInput = document.getElementById('hours');
const minutesInput = document.getElementById('minutes');
const secondsInput = document.getElementById('seconds');

const daysDisplay = document.getElementById('daysDisplay');
const hoursDisplay = document.getElementById('hoursDisplay');
const minutesDisplay = document.getElementById('minutesDisplay');
const secondsDisplay = document.getElementById('secondsDisplay');
const currentTimeDisplay = document.getElementById('currentTime');
const statusText = document.getElementById('statusText');

const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');

let countdownValue = 0;
let timerId = null;
let isRunning = false;

function pad(value) {
  return String(value).padStart(2, '0');
}

function updateClock() {
  const now = new Date();
  const timeString = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  currentTimeDisplay.textContent = timeString;
}

function syncInputsFromValue(totalSeconds) {
  const days = Math.floor(totalSeconds / 86400);
  const remainingAfterDays = totalSeconds % 86400;
  const hours = Math.floor(remainingAfterDays / 3600);
  const remainingAfterHours = remainingAfterDays % 3600;
  const minutes = Math.floor(remainingAfterHours / 60);
  const seconds = remainingAfterHours % 60;

  daysInput.value = days;
  hoursInput.value = hours;
  minutesInput.value = minutes;
  secondsInput.value = seconds;
}

function getInputValueInSeconds() {
  const days = Number(daysInput.value || 0);
  const hours = Number(hoursInput.value || 0);
  const minutes = Number(minutesInput.value || 0);
  const seconds = Number(secondsInput.value || 0);

  return (days * 86400) + (hours * 3600) + (minutes * 60) + seconds;
}

function renderCountdown(totalSeconds) {
  const safeTotal = Math.max(0, totalSeconds);
  const days = Math.floor(safeTotal / 86400);
  const remAfterDays = safeTotal % 86400;
  const hours = Math.floor(remAfterDays / 3600);
  const remAfterHours = remAfterDays % 3600;
  const minutes = Math.floor(remAfterHours / 60);
  const seconds = remAfterHours % 60;

  daysDisplay.textContent = pad(days);
  hoursDisplay.textContent = pad(hours);
  minutesDisplay.textContent = pad(minutes);
  secondsDisplay.textContent = pad(seconds);

  statusText.textContent = safeTotal === 0 ? 'زمان به پایان رسید' : 'زمان باقیمانده';
}

function applyCountdownFromInputs() {
  countdownValue = getInputValueInSeconds();
  renderCountdown(countdownValue);
}

function tick() {
  if (!isRunning) return;

  if (countdownValue <= 0) {
    stopTimer();
    renderCountdown(0);
    return;
  }

  countdownValue -= 1;
  renderCountdown(countdownValue);

  if (countdownValue <= 0) {
    stopTimer();
    syncInputsFromValue(0);
  } else {
    syncInputsFromValue(countdownValue);
  }
}

function startTimer() {
  const value = getInputValueInSeconds();
  if (value <= 0) {
    renderCountdown(0);
    return;
  }

  countdownValue = value;
  isRunning = true;
  statusText.textContent = 'در حال اجرا';

  if (timerId) {
    clearInterval(timerId);
  }

  timerId = setInterval(tick, 1000);
}

function stopTimer() {
  isRunning = false;
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
}

function resetTimer() {
  stopTimer();
  countdownValue = getInputValueInSeconds();
  renderCountdown(countdownValue);
  statusText.textContent = 'زمان باقیمانده';
}

[daysInput, hoursInput, minutesInput, secondsInput].forEach((input) => {
  input.addEventListener('input', () => {
    stopTimer();
    applyCountdownFromInputs();
  });
});

startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', () => {
  stopTimer();
  statusText.textContent = 'توقف شد';
});
resetBtn.addEventListener('click', () => {
  syncInputsFromValue(getInputValueInSeconds());
  resetTimer();
});

updateClock();
setInterval(updateClock, 1000);
applyCountdownFromInputs();
