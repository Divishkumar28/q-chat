import "./ChatHeader.css";

import Avatar from "../../common/Avatar/Avatar";

import useChat from "../../../hooks/useChat";

function ChatHeader() {
  const {
    selectedUser,
  } = useChat();

  return (
    <header className="chat-header">

      <div className="chat-user">

        <Avatar name={selectedUser.name} />

        <div>

          <h3>{selectedUser.name}</h3>

          <p>
            {selectedUser.isOnline
              ? "Online"
              : "Offline"}
          </p>

        </div>

      </div>

    </header>
  );
}

export default ChatHeader;