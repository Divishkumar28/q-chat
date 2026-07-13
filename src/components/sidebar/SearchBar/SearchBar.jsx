import "./SearchBar.css";

import useChat from "../../../hooks/useChat";

function SearchBar() {
  const { searchTerm, searchUsers } = useChat();

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search users..."
        value={searchTerm}
        onChange={(e) => searchUsers(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;