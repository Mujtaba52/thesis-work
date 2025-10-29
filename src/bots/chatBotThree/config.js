import { createChatBotMessage } from 'react-chatbot-kit';

const config = {
    botName: "LUT Help desk",
    initialMessages: [createChatBotMessage(`Hi! I’m the LUT Helpdesk assistant. I can help with Moodle course visibility, campus Wi-Fi, library loans, and add/drop deadlines. What do you need help with today?`, {loading:true})],
    // No customComponents: minimalist, no avatar
    // customStyles: {
    //     botMessageBox: {
    //         backgroundColor: "#f5f5f5",
    //         color: '#222',
    //         borderRadius: '12px',
    //         margin: '8px 0'
    //     },
    //     chatButton: {
    //         backgroundColor: "#1746d1",
    //         color: '#fff',
    //         borderRadius: '6px',
    //         fontWeight: '500',
    //         boxShadow: 'none'
    //     },
    //     userMessageBox: {
    //         backgroundColor: '#222',
    //         color: '#fff',
    //         borderRadius: '12px',
    //         margin: '8px 0'
    //     }
    // },
    customStyles: {
        botMessageBox: {
            backgroundColor: "#f7f7f7",
            color: '#111',
            borderRadius: '12px',
            margin: '8px 0'
        },
        chatButton: {
            backgroundColor: "#967575",
            color: '#111',
            borderRadius: '32px',
            fontWeight: '500',
            boxShadow: 'none',
            border: '1px solid #ccc'
        },
       
    },
};

export default config;
