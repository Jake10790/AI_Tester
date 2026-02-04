const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;
const OLLAMA_URL = 'http://127.0.0.1:11434/api/generate';

app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// --- Templates ---
const SYSTEM_PROMPT = `
You are an expert Software QA Engineer. Your task is to generate comprehensive test cases based on the user's requirements.

Structure your response using the following format for each test case:

**Test Case ID**: [TC-00X]
**Title**: [Concise Title]
**Description**: [Brief description of what is being tested]
**Pre-Conditions**:
- [Condition 1]
**Test Steps**:
1. [Step 1]
2. [Step 2]
**Expected Result**: [What should happen]
**Priority**: [High/Medium/Low]

---
Generate only the test cases in Markdown format.
`;

// --- Routes ---

app.get('/health', async (req, res) => {
    try {
        const response = await fetch('http://127.0.0.1:11434');
        if (response.ok) {
            res.json({ status: 'ok', ollama: 'connected' });
        } else {
            res.status(500).json({ status: 'error', ollama: 'unreachable' });
        }
    } catch (error) {
        res.status(500).json({ status: 'error', ollama: 'offline', details: error.message });
    }
});

app.post('/api/generate', async (req, res) => {
    const { input } = req.body;

    if (!input) {
        return res.status(400).json({ success: false, error: 'Input is required' });
    }

    console.log(`[Generate] Received input: ${input.substring(0, 50)}...`);

    try {
        const payload = {
            model: 'llama3.2:3b',
            prompt: input,
            system: SYSTEM_PROMPT,
            stream: false
        };

        const response = await fetch(OLLAMA_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        if (data.response) {
            res.json({ success: true, data: data.response });
        } else {
            res.status(500).json({
                success: false,
                error: 'No response from model',
                raw: data
            });
        }

    } catch (error) {
        console.error('Ollama API Error:', error);
        res.status(500).json({ success: false, error: 'Failed to communicate with Ollama' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`- Chat UI: http://localhost:${PORT}`);
    console.log(`- API: http://localhost:${PORT}/api/generate`);
});
