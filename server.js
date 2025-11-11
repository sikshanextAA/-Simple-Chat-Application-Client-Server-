// This is the new AI Chatbot server script.

const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 8080 });

console.log('AI Chatbot server started on port 8080...');

// --- The Bot's Brain ---
// This function decides how the bot will reply.
function getBotResponse(userMessage) {
    const message = userMessage.toLowerCase();

    if (message.includes('hello') || message.includes('hi')) {
        return 'Hello there! How can I help you today?';
    }
    if (message.includes('how are you')) {
        return "I'm just a bot, but I'm doing great! Thanks for asking.";
    }
    if (message.includes('name')) {
        return 'You can call me ChatBot. What is your name?';
    }
    if (message.includes('time')) {
        return `The current time is ${new Date().toLocaleTimeString()}.`;
    }
    if (message.includes('weather')) {
        return "I can't check the weather, but I hope it's nice where you are!";
    }
    if (message.includes('help')) {
        return 'You can ask me about my name, the time, or just say hello!';
    }

    // If the bot doesn't understand, it gives a default reply.
    return "I'm not sure how to answer that. Try asking for 'help'.";
}


// Function to broadcast a message to all connected clients
function broadcast(message) {
    wss.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(message);
        }
    });
}

// Handle client connections
wss.on('connection', ws => {
    console.log('User connected to the chatbot.');

    // Handle messages from a client
    ws.on('message', message => {
        const receivedMessageStr = message.toString();
        const receivedMessageObj = JSON.parse(receivedMessageStr);

        console.log(`User said: ${receivedMessageObj.text}`);

        // 1. First, broadcast the user's own message back to everyone
        broadcast(receivedMessageStr);

        // 2. Then, get a response from the bot
        const botReplyText = getBotResponse(receivedMessageObj.text);

        // 3. Create the bot's message payload
        const botMessagePayload = {
            username: 'ChatBot',
            text: botReplyText
        };
        
        // 4. Wait a little bit to make it feel like the bot is "thinking"
        setTimeout(() => {
            broadcast(JSON.stringify(botMessagePayload));
        }, 1000); // 1-second delay
    });

    ws.on('close', () => {
        console.log('User has disconnected.');
    });
});