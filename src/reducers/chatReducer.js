export const chatActions = {
  SELECT_USER: "SELECT_USER",
  SET_SEARCH_TERM: "SET_SEARCH_TERM",
  SEND_MESSAGE: "SEND_MESSAGE",
};

function chatReducer(state, action) {
  switch (action.type) {
    case chatActions.SELECT_USER:
      return {
        ...state,
        selectedUser: action.payload,
      };

    case chatActions.SET_SEARCH_TERM:
      return {
        ...state,
        searchTerm: action.payload,
      };

    case chatActions.SEND_MESSAGE: {
      const { userId, message } = action.payload;

      return {
        ...state,
        messages: {
          ...state.messages,
          [userId]: [
            ...(state.messages[userId] || []),
            message,
          ],
        },
      };
    }

    default:
      return state;
  }
}

export default chatReducer;