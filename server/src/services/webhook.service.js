import axios from "axios";

export const triggerWebhook = async (url, payload) => {
  try {
    await axios.post(url, payload);
  } catch (err) {
    console.error("Webhook failed");
  }
};
