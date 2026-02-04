document.addEventListener('DOMContentLoaded', () => {
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const chatHistory = document.getElementById('chat-history');
    const systemStatus = document.getElementById('system-status');
    const statusDot = document.querySelector('.status-indicator .dot');

    // Auto-resize textarea
    userInput.addEventListener('input', function () {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
        if (this.value.trim().length > 0) {
            sendBtn.removeAttribute('disabled');
        } else {
            sendBtn.setAttribute('disabled', 'true');
        }
    });

    // Check System Health
    checkHealth();

    // Event Listeners
    sendBtn.addEventListener('click', sendMessage);
    userInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    async function checkHealth() {
        try {
            const res = await fetch('/health');
            if (res.ok) {
                systemStatus.textContent = "System Online";
                statusDot.classList.add('online');
            } else {
                throw new Error('Health check failed');
            }
        } catch (e) {
            systemStatus.textContent = "System Offline";
            statusDot.classList.remove('online');
            appendMessage('system', '⚠️ **Connection Error**: Could not connect to the server or Ollama. Please ensure `server.js` and Ollama are running.');
        }
    }

    async function sendMessage() {
        const text = userInput.value.trim();
        if (!text) return;

        // Clear input
        userInput.value = '';
        userInput.style.height = 'auto';
        sendBtn.setAttribute('disabled', 'true');

        // Add User Message
        appendMessage('user', text);

        // Add Loading Indicator
        const loadingId = appendLoading();

        try {
            const response = await fetch('/api/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ input: text })
            });

            const data = await response.json();

            // Remove loading
            removeMessage(loadingId);

            if (data.success) {
                appendMessage('system', data.data);
            } else {
                appendMessage('system', `❌ **Error**: ${data.error || 'Unknown error occurred'}`);
            }

        } catch (error) {
            removeMessage(loadingId);
            appendMessage('system', `❌ **Network Error**: ${error.message}`);
        }
    }

    function appendMessage(sender, htmlContent) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender}-message`;

        let avatarIcon = sender === 'user' ? 'fa-user' : 'fa-wand-magic-sparkles';

        // Parse Markdown if system
        const contentBody = sender === 'system' ? marked.parse(htmlContent) : htmlContent;

        msgDiv.innerHTML = `
            <div class="avatar"><i class="fa-solid ${avatarIcon}"></i></div>
            <div class="content">${contentBody}</div>
        `;

        chatHistory.appendChild(msgDiv);
        chatHistory.scrollTop = chatHistory.scrollHeight;
    }

    function appendLoading() {
        const id = 'loading-' + Date.now();
        const msgDiv = document.createElement('div');
        msgDiv.className = 'message system-message';
        msgDiv.id = id;
        msgDiv.innerHTML = `
            <div class="avatar"><i class="fa-solid fa-wand-magic-sparkles"></i></div>
            <div class="content">
                <div class="typing-indicator">
                    <span></span><span></span><span></span>
                </div>
            </div>
        `;
        chatHistory.appendChild(msgDiv);
        chatHistory.scrollTop = chatHistory.scrollHeight;
        return id;
    }

    function removeMessage(id) {
        const el = document.getElementById(id);
        if (el) el.remove();
    }
});
