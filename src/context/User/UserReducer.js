import {
  GET_USERS,
  GET_PROFILE,
  CREATE_USER,
  UPDATE_USER,
  DELETE_USER,
  SET_MODAL_DATA,
} from "../Types";

export default (state, action) => {
  const { type, payload } = action;

  switch (type) {
    case GET_USERS:
      return {
        ...state,
        users: payload,
      };
    case GET_PROFILE:
      return {
        ...state,
        selectedUser: payload,
      };

    case CREATE_USER:
      const newUser = {
        id: payload.id,
        first_name: payload.name,
        last_name: `(${payload.job})`,
        email: "N/A",
        // avatar: "https://i.pravatar.cc/70",
      };
      return {
        ...state,
        users: [...state.users, newUser],
      };

    case UPDATE_USER:
      const { id, data } = payload;
      return {
        ...state,
        users: state.users.map((user) =>
          user.id === id
            ? {
                ...user,
                first_name: data.name,
                last_name: `(${data.job})`,
              }
            : user
        ),
        selectedUser:
          state.selectedUser && state.selectedUser.id === id
            ? {
                ...state.selectedUser,
                first_name: data.name,
                last_name: `(${data.job})`,
              }
            : state.selectedUser,
      };

    case DELETE_USER:
      return {
        ...state,
        users: state.users.filter((user) => user.id !== payload),
        selectedUser:
          state.selectedUser && state.selectedUser.id === payload
            ? null
            : state.selectedUser,
      };

    case SET_MODAL_DATA:
      return {
        ...state,
        modalData: payload,
      };
    default:
      return state;
  }
};
