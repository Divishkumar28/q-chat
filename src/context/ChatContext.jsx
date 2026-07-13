import {
  createContext,
  useMemo,
  useReducer,
} from "react";

import initialChatState from "../data/initialChatState";
import currentUser from "../data/currentUser";

import chatReducer, {
  chatActions,
} from "../reducers/chatReducer";

import { generateId } from "../utils/generateId";

export const ChatContext = createContext(null);

function ChatProvider({ children }) {
  const [state, dispatch] = useReducer(
    chatReducer,
    initialChatState
  );

  const conversation = useMemo(() => {
  if (!state.selectedUser) {
    return [];
  }

  return state.messages[state.selectedUser.id] || [];
}, [state.messages, state.selectedUser]);


  const selectUser = (user) => {
    dispatch({
      type: chatActions.SELECT_USER,
      payload: user,
    });
  };

  const searchUsers = (value) => {
    dispatch({
      type: chatActions.SET_SEARCH_TERM,
      payload: value,
    });
  };

  const sendMessage = (text) => {
  if (!state.selectedUser) return;

  const trimmedText = text.trim();

  if (!trimmedText) return;

  const message = {
    id: generateId(),
    senderId: currentUser.id,
    text: trimmedText,
    timestamp: new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };

  dispatch({
    type: chatActions.SEND_MESSAGE,
    payload: {
      userId: state.selectedUser.id,
      message,
    },
  });
};

  const getLastMessage = (userId) => {
    const messages = state.messages[userId] || [];

    if (!messages.length) {
      return "No messages yet";
    }

    return messages[messages.length - 1].text;
  };

  const value = {
    currentUser,
    users: state.users,
    selectedUser: state.selectedUser,
    conversation,
    searchTerm: state.searchTerm,

    selectUser,
    searchUsers,
    sendMessage,
    getLastMessage,
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
}

export default ChatProvider;