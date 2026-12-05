## Overview

NADIA (Nadi Deteksi Dini Preeklamsia) is a smart medical device prototype designed for early preeclampsia risk screening in primary healthcare facilities (Posyandu, Pustu, and Puskesmas), validated through a Digital Twin and Hardware-in-the-Loop (HIL) architecture.

## Problem

Early preeclampsia detection in first-tier healthcare settings requires a device that is portable, non-invasive, resilient to ambient temperature bias (cold-induced vasoconstriction), and reliable even under unstable internet connectivity in remote areas.

## Objectives

- Build embedded firmware on the ESP32-S3 that simulates real-time 100 Hz Dual-PPG signal acquisition (210 samples) alongside proximal-distal temperature readings.
- Integrate bidirectional MQTT telemetry (via EMQX Broker) connecting the edge device, AI backend (FastAPI), and web dashboard.
- Provide an Offline-First / Store-and-Forward local buffering mechanism so screening records remain intact when connectivity drops.

## Workflow & Architecture

The ESP32-S3 device in Wokwi reads temperature inputs from two potentiometers (GPIO1 and GPIO2), generates four Dual-PPG waveform scenarios (NORMAL, COLD_BIAS, MOTION_ARTIFACT, and SUBCLINICAL_STIFFNESS), and publishes JSON telemetry payloads to the MQTT topic `nadia/kel11/device/telemetry`. The AI backend validates the Signal Quality Index (S_SQI), extracts APG features, and applies thermal compensation before sending triage results back to the device's OLED display via `nadia/kel11/device/result`.

## Implementation

Developed in VS Code using PlatformIO (Arduino framework) and simulated on Wokwi (`board-esp32-s3-devkitc-1`) with PubSubClient, ArduinoJson, and Adafruit SSD1306 libraries alongside NTP network time synchronization.

## Challenges & Solutions

The lack of physical optical medical sensors in the Wokwi simulator was addressed by implementing a multi-Gaussian mathematical model (P1, dicrotic notch, P2) directly inside the firmware and mapping potentiometers to dynamically simulate proximal-distal temperature gradients.

## Results

The simulation successfully connects to the public `broker.emqx.io` broker, synchronizes timestamps via NTP, streams 210-sample JSON telemetry packets reliably, and executes local queue buffering (up to 5 records) when the offline mode button is triggered.

## Lessons Learned

Adopting a Digital Twin workflow enables thorough validation of JSON data contracts, device state machines, and clinical edge-case scenarios before physical hardware fabrication begins.
