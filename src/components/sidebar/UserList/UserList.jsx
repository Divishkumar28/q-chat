import { useMemo } from "react";

import "./UserList.css";

import UserCard from "../UserCard/UserCard";

import useChat from "../../../hooks/useChat";

function UserList() {
  const {
    users,
    searchTerm,
  } = useChat();

  const filteredUsers = useMemo(() => {
    return users.filter((user) =>
      user.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );
  }, [users, searchTerm]);

  if (!filteredUsers.length) {
    return (
      <div className="user-list-empty">
        No users found.
      </div>
    );
  }

  return (
    <div className="user-list">
      {filteredUsers.map((user) => (
        <UserCard
          key={user.id}
          user={user}
        />
      ))}
    </div>
  );
}

export default UserList;