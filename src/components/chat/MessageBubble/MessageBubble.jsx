import "./MessageBubble.css";

import useChat from "../../../hooks/useChat";

function MessageBubble({ message }) {

  const {
    currentUser,
  } = useChat();

  const isCurrentUser =
    message.senderId === currentUser.id;

  return (
    <div
      className={`message-row ${
        isCurrentUser
          ? "sent"
          : "received"
      }`}
    >

      <div
        className={`message-bubble ${
          isCurrentUser
            ? "sent-bubble"
            : ""
        }`}
      >

        <p>{message.text}</p>

        <span>{message.timestamp}</span>

      </div>

    </div>
  );
}

export default MessageBubble;