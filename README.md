# 🚀 Local LLM Test Case Generator

A premium, privacy-focused tool that generates comprehensive test cases using a local **Ollama** model (`llama3.2`).

## 🏗️ Architecture
- **Frontend**: Clean HTML5/CSS3 (Glassmorphism design) + Vanilla JS.
- **Backend**: Node.js + Express (Acts as a proxy/controller).
- **AI Engine**: Ollama (Running locally).

## ⚡ Prerequisites
1.  **Ollama**: Must be installed and running.
    -   Download: [ollama.com](https://ollama.com)
    -   Run: `ollama serve` (usually runs in background)
2.  **Model**:
    -   `ollama pull llama3.2`
3.  **Node.js**: v18+ installed.

## 🚀 How to Run
1.  **Open Terminal** in this folder.
2.  **Install Dependencies** (First time only):
    ```bash
    npm install
    ```
3.  **Start Server**:
    ```bash
    npm start
    ```
4.  **Access UI**:
    -   Open Browser: `http://localhost:3000`

## 🧠 Usage
1.  Enter a requirement (e.g., "Login page with Google Auth or Email/Password").
2.  Click Send.
3.  The Agent will generate structured test cases (ID, Steps, Expected Results).

## 📂 Project Structure
- `public/`: Frontend assets.
- `server.js`: Backend logic & Prompt Engineering.
- `architecture/`: System documentation.
