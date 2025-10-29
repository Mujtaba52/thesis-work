import { createChatBotMessage } from 'react-chatbot-kit';

const config = {
    botName: "LUT Help desk",
    initialMessages: [createChatBotMessage(`Welcome to the LUT Helpdesk. I assist with Moodle course visibility, campus Wi-Fi, library borrowing, and add/drop deadlines. Please type your question.`, {loading:true})],
    // No customComponents: minimalist, no avatar
    customStyles: {
        botMessageBox: {
            backgroundColor: "#f5f5f5",
            color: '#222',
            borderRadius: '12px',
            margin: '8px 0'
        },
        chatButton: {
            backgroundColor: "#967575",
            color: '#fff',
            borderRadius: '6px',
            fontWeight: '500',
            boxShadow: 'none'
        },
        userMessageBox: {
            backgroundColor: '#222',
            color: '#fff',
            borderRadius: '12px',
            margin: '8px 0'
        }
    },
     
};

export default config;
