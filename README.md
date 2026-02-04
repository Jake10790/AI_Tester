# 🚀 Local LLM Test Case Generator

A premium, privacy-focused tool that generates comprehensive test cases using a local **Ollama** model. This application utilizes **Node.js** and **Ollama** to create a zero-cost, offline-capable test generation assistant.

![Status](https://img.shields.io/badge/Status-Active-success)
![Ollama](https://img.shields.io/badge/AI-Ollama-blue)
![Model](https://img.shields.io/badge/Model-Llama3.2-purple)

## 🌟 Features
-   **Local & Private**: No data leaves your machine. Everything runs on localhost.
-   **Model**: Powered by `llama3.2:3b` (or similar) via Ollama.
-   **Modern UI**: Glassmorphism design with dark mode and real-time status indicators.
-   **Smart Formatting**: Automatically formats test cases into clean Markdown (ID, Scenarios, Steps, Expected Results).

## 🏗️ Architecture
-   **Frontend**: Vanilla JS + HTML5 + CSS3 (Glassmorphism).
-   **Backend**: Node.js + Express (Proxy).
-   **AI Protocol**: REST API communication with local Ollama instance (`127.0.0.1:11434`).

## ⚡ Prerequisites
1.  **Ollama**: Download from [ollama.com](https://ollama.com).
2.  **Node.js**: v18 or higher.
3.  **Git**: For version control.

## 🚀 Installation & Setup

### 1. Setup AI Model
Open your terminal and pull the required model:
```bash
ollama pull llama3.2
# The system defaults to 'llama3.2:3b'. 
# If you use a different model, update it in 'server.js'.
```

### 2. Clone & Install
```bash
git clone https://github.com/Jake10790/AI_Tester.git
cd AI_Tester
npm install
```

### 3. Run Application
```bash
# Start the Node.js server
npm start
```
The server will start at `http://localhost:3000`.

## 🧠 How to Use
1.  Open `http://localhost:3000` in your browser.
2.  Ensure your Ollama app is running (`ollama serve`).
3.  Type a requirement in the chat box.
    -   *Example*: "Create a login page test for a banking app with 2FA and error handling."
4.  The Agent will generate a structured test plan including:
    -   Test Case IDs
    -   Pre-conditions
    -   Step-by-step instructions
    -   Expected results

## 📂 Project Structure
```text
├── public/             # Frontend Client
│   ├── index.html      # Glassmorphism UI
│   ├── style.css       # Animations & Dark Mode
│   └── app.js          # Chat Logic & Markdown Parsing
├── architecture/       # System SOPs
├── tools/              # Helper scripts
├── server.js           # Express Backend & Prompt Engineering
└── README.md           # Documentation
```

## 🛡️ Troubleshooting
-   **"System Offline"**: Ensure Ollama is running (`ollama serve`) and accessible at port 11434.
-   **"Model not found"**: Run `ollama list` to see your models. If you have `llama3.2` but under a different tag, update `server.js` line 60.

---
*Built with the B.L.A.S.T. Protocol by Antigravity.*
