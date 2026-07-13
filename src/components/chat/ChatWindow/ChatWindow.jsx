import "./ChatWindow.css";

import ChatHeader from "../ChatHeader/ChatHeader";
import MessageList from "../MessageList/MessageList";
import ChatInput from "../ChatInput/ChatInput";
import useChat from "../../../hooks/useChat";

function ChatWindow() {
  const { selectedUser } = useChat();

  if (!selectedUser) {
    return (
      <section className="chat-window empty-chat">
        <div className="empty-chat-content">
          <h2>Welcome 👋</h2>

          <p>
            Select a conversation from the sidebar
            to start chatting.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="chat-window">
      <ChatHeader />
      <MessageList />
      <ChatInput />
    </section>
  );
}

export default ChatWindow;