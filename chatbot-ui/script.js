document.addEventListener('DOMContentLoaded', () => {
    const chatBox = document.getElementById('chat-box');
    const chatForm = document.getElementById('chat-form');
    const userInput = document.getElementById('user-input');
    const botAvatarIcon = document.getElementById('bot-avatar-icon').innerHTML;

    chatForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const userMessage = userInput.value.trim();
        if (userMessage) {
            addMessage(userMessage, 'user-message');
            userInput.value = '';
            const loadingElement = addMessage('...', 'bot-message loading');

            try {
                const botResponse = await getBotResponse(userMessage);
                chatBox.removeChild(loadingElement);
                addMessage(botResponse, 'bot-message');
            } catch (error) {
                console.error(error);
                chatBox.removeChild(loadingElement);
                addMessage('Sorry, something went wrong. Please try again.', 'bot-message');
            }
        }
    });

    function addMessage(message, className) {
        const messageElement = document.createElement('div');
        messageElement.classList.add('message', className);

        const avatar = document.createElement('div');
        avatar.classList.add('avatar');
        if (className.includes('bot-message')) {
            avatar.innerHTML = botAvatarIcon;
        }

        const messageContent = document.createElement('div');
        messageContent.classList.add('message-content');
        messageContent.textContent = message;

        messageElement.appendChild(avatar);
        messageElement.appendChild(messageContent);
        chatBox.appendChild(messageElement);
        chatBox.scrollTop = chatBox.scrollHeight;
        return messageElement;
    }

    async function getBotResponse(userMessage) {
        const apiUrl = 'https://api.openai.com/v1/completions';
        
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: 'text-davinci-003',
                prompt: `You are a helpful assistant. The user says: ${userMessage}`,
                max_tokens: 150,
                temperature: 0.7,
                stop: ["\n"]
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(`OpenAI API request failed: ${errorData.error.message}`);
        }

        const data = await response.json();
        return data.choices[0].text.trim();
    }

    // Initial bot message
    addMessage("Hello! I'm a chatbot with a Gemini-style interface. How can I help you today?", "bot-message");
});
