# ESP32 Blynk Notification Simulator

A browser-only simulator for an ESP32 temperature monitoring project.

## Features

- Simulated DHT11 temperature and humidity
- Adjustable high-temperature threshold
- Automatic LED and buzzer activation
- Manual buzzer silence / re-enable control (LED follows buzzer state)
- Simulated Blynk high-temperature notification
- Event log
- Responsive dashboard layout

## How to run

Open `index.html` in a browser.

For the simplest local server:

```bash
python -m http.server 8000
```

Then browse to:

```text
http://localhost:8000
```

## Important

This is a front-end simulation only. It does not connect to real Blynk Cloud or a physical ESP32.

The simulated logic is:

```text
Temperature >= Threshold
        |
        +--> LED ON
        +--> Buzzer ON (unless silenced)\n        +--> LED follows buzzer state
        +--> Generate simulated Blynk notification
```
