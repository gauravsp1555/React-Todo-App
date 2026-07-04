# 📝 TaskMaster

<p align="center"><i>A calm, polished task planner built with React, featuring priority labels, smooth task organization, offline support, and a fresh teal-green experience.</i></p>

<img src="./screenshots/baner.png" alt="App Banner" />

## 💻 Tech Stack

<ul style="display: flex; flex-direction: column; gap:10px;">
  <li style="vertical-align: middle;">
    <img src="https://go-skill-icons.vercel.app/api/icons?i=react" alt="react" width="24" style="vertical-align: middle; margin-right: 4px;" /> React
  </li>
  <li style="vertical-align: middle;">
    <img src="https://go-skill-icons.vercel.app/api/icons?i=typescript" alt="typescript" width="20" style="vertical-align: middle;margin-right: 4px;" /> Typescript
  </li>
  <li style="vertical-align: middle;">
    <img src="https://go-skill-icons.vercel.app/api/icons?i=vite" alt="vite" width="24" style="vertical-align: middle;margin-right: 4px;" /> Vite
  </li>
  <li style="vertical-align: middle;">
    <img src="https://go-skill-icons.vercel.app/api/icons?i=vitest" alt="vitest" width="24" style="vertical-align: middle;margin-right: 4px;" /> Vitest
  </li>
  <li style="vertical-align: middle;">
    <img src="https://go-skill-icons.vercel.app/api/icons?i=emotion" alt="emotion" width="24" style="vertical-align: middle;margin-right: 4px;" /> Emotion
  </li>
  <li style="vertical-align: middle;">
    <img src="https://go-skill-icons.vercel.app/api/icons?i=mui" alt="mui" width="24" style="vertical-align: middle;margin-right: 4px;" /> Material UI (MUI)
  </li>
</ul>

## ⚡ Features

### 🔗 Share Tasks by Link or QR Code
Easily share your tasks with others using a generated link or QR code directly from the app.

<img src="./screenshots/ShareDialog.png" width="300px" alt="Shared Task" />

### 🤖 AI Emoji Suggestions
This feature uses Chrome’s experimental `window.LanguageModel` API powered by **Gemini Nano** — an on-device LLM.
*(Requires Chrome Canary 128+ with the Gemini Nano model installed)*

<img src="./screenshots/emoji-ai.gif" alt="AI Emoji" width="360px" style="border-radius:12px" />

### 🔄 P2P Task Sync with WebRTC
Securely sync all data between devices using peer-to-peer WebRTC connections. Devices pair via QR code, and data is transferred directly between them without being stored in the cloud.
- Tasks and categories auto-merge based on recent edits.
- Granular control over which device to sync settings from.

### 🎨 Color Themes & Dark Mode
Choose from various color themes and toggle between light and dark modes to suit your preferences.

<img src="./screenshots/settings.png" width="500px" alt="Settings and Themes" />

### 🗣️ Task Reading Aloud
Option to have tasks read aloud using the native `SpeechSynthesis` API, with a selection of voices to choose from.

### 📥 Import/Export Tasks
Easily back up your tasks or transfer them to other devices by importing and exporting data as JSON files.

### 📴 Progressive Web App (PWA)
Install the app on your device to use it **offline**. It behaves like a native app with system shortcuts and app badges.

<img src="./screenshots/pwaTaskBar.png" alt="PWA Taskbar" width="260px" />

### 🔄 Update Prompt & Splash Screens
- Custom update prompt notifies users when a new version is available.
- Automatically generated custom splash screens for a smooth, native-like launch experience on iOS/iPadOS.

## 👨‍💻 Installation & Local Development

To install and run the project locally, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/gauravsp1555][gauravsp1555]/[Your-Repository-Name].git