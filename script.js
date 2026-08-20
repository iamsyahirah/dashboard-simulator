const temperatureSlider = document.getElementById("temperatureSlider");
const humiditySlider = document.getElementById("humiditySlider");
const thresholdSlider = document.getElementById("thresholdSlider");

const temperatureValue = document.getElementById("temperatureValue");
const humidityValue = document.getElementById("humidityValue");
const thresholdValue = document.getElementById("thresholdValue");

const temperatureBadge = document.getElementById("temperatureBadge");
const systemStatus = document.getElementById("systemStatus");

const ledStatus = document.getElementById("ledStatus");
const buzzerStatus = document.getElementById("buzzerStatus");
const ledSwitch = document.getElementById("ledSwitch");
const buzzerSwitch = document.getElementById("buzzerSwitch");
const ledIcon = document.getElementById("ledIcon");

const silenceBtn = document.getElementById("silenceBtn");
const enableBtn = document.getElementById("enableBtn");

const notificationList = document.getElementById("notificationList");
const eventLog = document.getElementById("eventLog");
const clearLogBtn = document.getElementById("clearLogBtn");
const resetBtn = document.getElementById("resetBtn");
const clock = document.getElementById("clock");

let buzzerSilenced = false;
let alertActive = false;
let lastNotificationCondition = false;

function nowTime() {
  return new Date().toLocaleTimeString();
}

function addLog(message) {
  const item = document.createElement("div");
  item.className = "log-item";
  item.innerHTML = `<time>${nowTime()}</time>${message}`;
  eventLog.prepend(item);
}

function showBlynkNotification(temp, threshold) {
  const empty = notificationList.querySelector(".empty-state");
  if (empty) empty.remove();

  const item = document.createElement("div");
  item.className = "notification";
  item.innerHTML = `
    <div class="notification-head">
      <strong>High Temperature Alert</strong>
      <small>${nowTime()}</small>
    </div>
    <div>Temperature reached ${temp.toFixed(1)} °C.</div>
    <small>Threshold: ${threshold.toFixed(1)} °C • Device: ESP32-SIM-01</small>
  `;
  notificationList.prepend(item);

  addLog(`Blynk event sent: high_temperature (${temp.toFixed(1)} °C).`);
}

function updateOutputs() {
  const temp = Number(temperatureSlider.value);
  const threshold = Number(thresholdSlider.value);

  temperatureValue.textContent = temp.toFixed(1);
  humidityValue.textContent = humiditySlider.value;
  thresholdValue.textContent = threshold.toFixed(1);

  alertActive = temp >= threshold;

  if (alertActive) {
    temperatureBadge.textContent = "High";
    temperatureBadge.className = "badge warning";
    systemStatus.textContent = "HIGH TEMPERATURE";
    systemStatus.className = "system-state alert-state";

    if (!buzzerSilenced) {
      // LED follows the buzzer: both outputs are ON during an active alert.
      ledStatus.textContent = "ON";
      ledSwitch.classList.add("on");
      ledSwitch.classList.remove("off");
      ledIcon.classList.add("active");

      buzzerStatus.textContent = "ON";
      buzzerSwitch.classList.add("on");
      buzzerSwitch.classList.remove("off");
      document.querySelector(".buzzer-icon").classList.add("active");
    } else {
      // Silencing the buzzer also switches the LED OFF.
      ledStatus.textContent = "OFF";
      ledSwitch.classList.remove("on");
      ledSwitch.classList.add("off");
      ledIcon.classList.remove("active");

      buzzerStatus.textContent = "SILENCED";
      buzzerSwitch.classList.remove("on");
      buzzerSwitch.classList.add("off");
      document.querySelector(".buzzer-icon").classList.remove("active");
    }

    if (!lastNotificationCondition) {
      showBlynkNotification(temp, threshold);
    }
  } else {
    temperatureBadge.textContent = "Normal";
    temperatureBadge.className = "badge";
    systemStatus.textContent = "NORMAL";
    systemStatus.className = "system-state normal-state";

    ledStatus.textContent = "OFF";
    buzzerStatus.textContent = "OFF";

    ledSwitch.classList.remove("on");
    buzzerSwitch.classList.remove("on");
    ledSwitch.classList.add("off");
    buzzerSwitch.classList.add("off");

    ledIcon.classList.remove("active");
    document.querySelector(".buzzer-icon").classList.remove("active");
  }

  lastNotificationCondition = alertActive;
}

temperatureSlider.addEventListener("input", () => {
  updateOutputs();
});

humiditySlider.addEventListener("input", () => {
  humidityValue.textContent = humiditySlider.value;
});

thresholdSlider.addEventListener("input", () => {
  updateOutputs();
});

silenceBtn.addEventListener("click", () => {
  buzzerSilenced = true;
  addLog("Manual control: buzzer silenced.");
  updateOutputs();
});

enableBtn.addEventListener("click", () => {
  buzzerSilenced = false;
  addLog("Manual control: buzzer enabled.");
  updateOutputs();
});

clearLogBtn.addEventListener("click", () => {
  eventLog.innerHTML = "";
});

resetBtn.addEventListener("click", () => {
  temperatureSlider.value = 29;
  humiditySlider.value = 65;
  thresholdSlider.value = 31;
  buzzerSilenced = false;
  alertActive = false;
  lastNotificationCondition = false;
  notificationList.innerHTML = '<div class="empty-state">No Blynk notifications yet.</div>';
  eventLog.innerHTML = "";
  addLog("Simulation reset.");
  updateOutputs();
});

function updateClock() {
  clock.textContent = new Date().toLocaleTimeString();
}

setInterval(updateClock, 1000);
updateClock();
addLog("ESP32 simulator started. Device connected to Blynk Cloud.");
updateOutputs();
