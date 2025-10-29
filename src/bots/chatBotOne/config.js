import { createChatBotMessage } from 'react-chatbot-kit';
import BotAvatar from './BotAvatar';

const config = {
    botName: "LUT Help desk",
    initialMessages: [createChatBotMessage(`Hi! I’m the LUT Helpdesk assistant. I can help with Moodle course visibility, campus Wi-Fi, library loans, and add/drop deadlines. What do you need help with today?`, {loading:true})],
    customComponents: {
        botAvatar: BotAvatar,
    },
    customStyles: {
        botMessageBox: {
            backgroundColor: "#0b0b0b", // deep/dark background to match LUT feel
            color: '#ffffff'
        },
        chatButton: {
            backgroundColor: "#e61b5a", // magenta accent inspired by logo
            color: '#ffffff'
        },
        userMessageBox: {
            backgroundColor: '#f5f5f5',
            color: '#111827'
        }
    },
};

export default config;