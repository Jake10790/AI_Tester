# Project Constitution (gemini.md)

## Data Schemas

### Core Interaction Schema
```json
{
  "request": {
    "user_input": "string (The functionality or requirement description)",
    "template_type": "string (default: 'standard_test_case')"
  },
  "response": {
    "generated_content": "string (Markdown formatted test cases)",
    "raw_model_response": "string",
    "metadata": {
      "model": "llama3.2",
      "timestamp": "ISO8601 string"
    }
  }
}
```

### Template Structure
```json
{
  "template_name": "string",
  "system_prompt": "string (The governing instruction for the LLM)",
  "structure_format": "string (The desired output format description, e.g., Gherkin, Table)"
}
```

## Behavioral Rules
1. **Model Enforcement**: MUST use `llama3.2` via Ollama.
2. **Template Adherence**: All requests must pass through a strict System Prompt template to ensure consistent output format.
3. **UI Interaction**: The primary interface is a Chat UI.
4. **Local Execution**: All processing happens locally; no external calls beyond `localhost`.

## Architectural Invariants
1. **Layered Architecture**: 
    - Layer 1: Architecture (`architecture/`) - SOPs
    - Layer 2: Navigation (Decision Making) - Agent Logic
    - Layer 3: Tools (`tools/`) - Node.js Scripts (due to environment constraints)
2. **Data-First**: Schema must be defined before coding tools.
3. **Internal Proxy**: Use a local Node.js server (`server.js`) to bridge the Browser UI and Ollama to handle CORS and logic.
4. **Deliverables**: Final payload is what matters; `.tmp/` is ephemeral.
