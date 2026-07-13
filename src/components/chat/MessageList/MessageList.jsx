import { useEffect, useRef, useState } from "react";
import { MdKeyboardArrowDown } from "react-icons/md";

import "./MessageList.css";

import MessageBubble from "../MessageBubble/MessageBubble";
import useChat from "../../../hooks/useChat";

function MessageList() {
  const { conversation } = useChat();

  const messageListRef = useRef(null);
  const bottomRef = useRef(null);

  const [showScrollButton, setShowScrollButton] =
    useState(false);

  // Scroll to bottom whenever a conversation changes
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "auto",
    });

    setShowScrollButton(false);
  }, [conversation]);

  // Show / Hide scroll button
  const handleScroll = () => {
    const container = messageListRef.current;

    if (!container) return;

    const distanceFromBottom =
      container.scrollHeight -
      container.scrollTop -
      container.clientHeight;

    setShowScrollButton(distanceFromBottom > 250);
  };

  // Scroll to latest message
  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });

    setShowScrollButton(false);
  };

  return (
    <div className="message-list-container">
      <div
        ref={messageListRef}
        className="message-list"
        onScroll={handleScroll}
      >
        {conversation.map((message) => (
          <MessageBubble
            key={message.id}
            message={message}
          />
        ))}

        <div ref={bottomRef} />
      </div>

      {showScrollButton && (
        <button
          className="scroll-to-bottom-btn"
          onClick={scrollToBottom}
          aria-label="Scroll to latest message"
          title="Scroll to latest message"
        >
          <MdKeyboardArrowDown size={26} />
        </button>
      )}
    </div>
  );
}

export default MessageList;