import React from 'react';
import { chatWithBotTwo } from "../../lib/api/chatBotApis" // Import the API function
// formal tone
const ActionProvider = ({ createChatBotMessage, setState, children }) => {
  const handleUserQuery = async (query) => {
    try {
      const response = await chatWithBotTwo(query);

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
