import { useState } from "react";

import "./ChatInput.css";

import useChat from "../../../hooks/useChat";

function ChatInput() {

  const {
    sendMessage,
  } = useChat();

  const [text, setText] = useState("");

  const handleSend = () => {

    sendMessage(text);

    setText("");

  };

  const handleKeyDown = (e) => {

    if (e.key === "Enter") {
      handleSend();
    }

  };

  return (
    <div className="chat-input">

      <input
        type="text"
        placeholder="Type a message..."
        value={text}
        onChange={(e) =>
          setText(e.target.value)
        }
        onKeyDown={handleKeyDown}
      />

      <button
        onClick={handleSend}
      >
        Send
      </button>

    </div>
  );
}

export default ChatInput;