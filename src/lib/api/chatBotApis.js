import axios from "axios";

const api = axios.create({
    baseURL : import.meta.env.VITE_API_URL,
    headers : {
        "Content-Type" : "application/json"
    }
})


export const chatWithBotOne = async (userQuery) => {
  try {
    const response = await api.post('/chat', {
      message: userQuery,
      tone: 'friendly',
      namespace: 'lut-helpdesk',
    });
    return response.data;
  } catch (error) {
    return handleApiError(error);
  }
};

export const chatWithBotTwo = async (userQuery) => {
  try {
    const response = await api.post('/chat', {
      message: userQuery,
      tone: 'formal',
      namespace: 'lut-helpdesk',
    });
    return response.data;
  } catch (error) {
    return handleApiError(error);
  }
};
