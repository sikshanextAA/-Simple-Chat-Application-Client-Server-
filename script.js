// This is the new client-side script for the chatbot.

const chatBox = document.getElementById('chatBox');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');

const username = "You"; // Your username is fixed

const socket = new WebSocket('ws://localhost:8080');

socket.onopen = () => {
    displayMessage({ username: 'ChatBot', text: 'Hello! I am a simple chatbot. Ask me for "help" to see what I can do.' });
};

socket.onmessage = (event) => {
    const message = JSON.parse(event.data);
    displayMessage(message);
};

socket.onclose = () => {
    displayMessage({ username: 'System', text: 'You have been disconnected.' });
};

function sendMessage() {
    const text = messageInput.value.trim();
    if (text !== '') {
        const messagePayload = {
            username: username,
            text: text
        };
        socket.send(JSON.stringify(messagePayload));
        messageInput.value = '';
    }
}

// --- UPDATED: This function now styles messages differently ---
function displayMessage(message) {
    const messageElement = document.createElement('div');
    
    // Add a class based on who sent the message
    if (message.username === 'ChatBot') {
        messageElement.className = 'message bot-message';
    } else {
        messageElement.className = 'message user-message';
    }
    
    // Add the username and text
    messageElement.innerHTML = `<span class="username">${message.username}</span>${message.text}`;
    
    chatBox.appendChild(messageElement);
    chatBox.scrollTop = chatBox.scrollHeight;
}

sendBtn.addEventListener('click', sendMessage);
messageInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        sendMessage();
    }
});