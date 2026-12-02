# Kick Control Button

A Manifest V3 browser extension that adds `-5s` and `+5s` seek buttons to the Kick (`kick.com`) video player[cite: 4, 5].

<img width="1167" height="77" alt="image" src="https://github.com/user-attachments/assets/6104d0ac-9994-4b55-98cf-db0a5330fd25" />


## How It Works

- Observes the DOM with `MutationObserver` until `#injected-embedded-channel-player-video` is available[cite: 4].
- Injects `-5s` and `+5s` buttons below the player and adjusts `video.currentTime` on click[cite: 4].
- Automatically fades controls after idle time and moves the button container into the active fullscreen element on fullscreen changes[cite: 4].

## Installation

1. Open `chrome://extensions` (or `edge://extensions` / `brave://extensions`).
2. Enable **Developer mode**.
3. Click **Load unpacked** and select the project folder containing `manifest.json` and `content.js`[cite: 4, 5].

