import "./Sidebar.css";

import SearchBar from "../SearchBar/SearchBar";
import UserList from "../UserList/UserList";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Chats</h2>
      </div>

      <SearchBar />

      <UserList />
    </aside>
  );
}

export default Sidebar;