import { createChatBotMessage } from 'react-chatbot-kit';
import BotAvatar from './BotAvatar';

const config = {
    botName: "LUT Help desk",
    initialMessages: [createChatBotMessage(`Welcome to the LUT Helpdesk. I assist with Moodle course visibility, campus Wi-Fi, library borrowing, and add/drop deadlines. Please type your question.`, {loading:true})],
    customComponents: {
        botAvatar: BotAvatar,
    },
    customStyles: {
        botMessageBox: {
            backgroundColor: "#0b0b0b",
            color: '#ffffff'
        },
        chatButton: {
            backgroundColor: "#e61b5a",
            color: '#ffffff'
        },
        userMessageBox: {
            backgroundColor: '#f5f5f5',
            color: '#111827'
        }
    },
};

export default config;