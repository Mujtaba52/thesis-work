import React from 'react';
import { chatWithBotOne } from "../../lib/api/chatBotApis" // Import the API function
// friendly tone
const ActionProvider = ({ createChatBotMessage, setState, children }) => {
  const handleUserQuery = async (query) => {
    try {
      const response = await chatWithBotOne(query);

      if (response.reply) {
        const botMessage = createChatBotMessage(response.reply, {
          loading: false,
        });

        setState((prevState) => ({
          ...prevState,
          messages: [...prevState.messages, botMessage],
        }));
      }

    } catch (error) {
      const errorMessage = createChatBotMessage("Sorry, something went wrong. Please try again.");
      setState((prevState) => ({
        ...prevState,
        messages: [...prevState.messages, errorMessage],
      }));
    }
  };

  return (
    <div>
      {React.Children.map(children, (child) => {
        return React.cloneElement(child, {
          actions: {
            handleUserQuery,
          },
        });
      })}
    </div>
  );
};

export default ActionProvider;
