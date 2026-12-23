// Lets any button open the chat panel that lives in the root layout.
export const CHAT_EVENT = "zenith:chat";
export const openChat = () => window.dispatchEvent(new Event(CHAT_EVENT));
