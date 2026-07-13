import "./UserCard.css";

import Avatar from "../../common/Avatar/Avatar";

import useChat from "../../../hooks/useChat";

function UserCard({ user }) {
  const {
    selectedUser,
    selectUser,
    getLastMessage,
  } = useChat();

  const isSelected =
    selectedUser?.id === user.id;

  return (
    <div
      className={`user-card ${
        isSelected ? "active" : ""
      }`}
      onClick={() => selectUser(user)}
    >
      <Avatar name={user.name} />

      <div className="user-card-content">
        <div className="user-card-header">
          <h4>{user.name}</h4>

          {user.isOnline && (
            <span className="online-dot"></span>
          )}
        </div>

        <p>{getLastMessage(user.id)}</p>
      </div>
    </div>
  );
}

export default UserCard;