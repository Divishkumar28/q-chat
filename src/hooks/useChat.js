import { useContext } from "react";
import { ChatContext } from "../context/ChatContext";

function useChat() {
  const context = useContext(ChatContext);

  if (!context) {
    throw new Error("useChat must be used within ChatProvider");
  }

  return context;
}

export default useChat;