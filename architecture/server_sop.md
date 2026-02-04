# Server & API Architecture SOP

## Overview
The backend is a lightweight Node.js/Express server acting as an intermediary between the Client UI and the Ollama LLM.

## Responsibilities
1.  **Serve Static Files**: Serve the `public/` directory (Chat UI).
2.  **Request Handling**: Accept user input from the UI.
3.  **Prompt Engineering**: Construct the full System Prompt + User Prompt based on selected templates.
4.  **LLM Bridge**: Proxy the formatted request to `http://localhost:11434/api/generate` (or `chat`).
5.  **Response Formatting**: Return the generated text to the client.

## Standard Template
**System Prompt:**
```text
You are an expert Software QA Engineer. Your task is to generate comprehensive test cases based on the user's requirements.
Output Format:
- **ID**: TC-XXX
- **Title**: Short description
- **Pre-Conditions**: Setup steps
- **Steps**:
  1. ...
  2. ...
- **Expected Result**: ...
- **Priority**: High/Medium/Low

Do not include any other text except the test cases.
```

## API Endpoints

### `POST /api/generate`
- **Payload**:
  ```json
  {
    "input": "User requirement string",
    "template": "default"
  }
  ```
- **Process**:
  1.  Inject `input` into the User Prompt.
  2.  Prepend the System Prompt.
  3.  Call Ollama `api/generate` (model: `llama3.2`).
  4.  Return result.

- **Response**:
  ```json
  {
    "success": true,
    "data": "Markdown string..."
  }
  ```

### `GET /health`
- **Process**: Check connection to Ollama.
- **Response**: `{ "status": "ok", "ollama": "connected" }`
