import users from "./users";
import messages from "./messages";

const initialChatState = {
  users,
  messages,
  selectedUser: null,
  searchTerm: "",
};

export default initialChatState;