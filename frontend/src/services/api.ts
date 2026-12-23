import axios from "axios";

export const analyzeRequirement = async (
  ticket: string
) => {
  const response = await axios.post(
    "http://localhost:8000/assistant/chat",
    { ticket }
  );

  return response.data;
};