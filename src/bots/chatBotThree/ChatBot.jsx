import Chatbot from 'react-chatbot-kit';
import config from './config';
import ActionProvider from './ActionProvider';
import MessageParser from './MessageParser';
// import 'react-chatbot-kit/build/main.css';
import { useState } from 'react';
import './ChatBotThree.css';



export const ChatBotThree = () => {
  const [showBotChat, setShowBotChat] = useState(true);
  const [showMessage, setShowMessage] = useState(true);

  const validateInput = (input) => {
    return input.length > 0 && input.trim().length !== 0;
  };

  const toggleBot = () => {
    setShowBotChat(!showBotChat);
    setShowMessage(false); 
  };

  return (
    <div className='fixed bottom-[20px] right-[20px] z-50'>

      {showBotChat && (
       <div className="absolute bottom-[60px] right-0 z-50">
          <Chatbot
            config={config}
            actionProvider={ActionProvider}
            messageParser={MessageParser}
            validator={validateInput}
            id="chatbot-three"
          />
        </div>
      )}
    </div>
  );
};

export default ChatBotThree;
