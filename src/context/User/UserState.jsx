import React, { useReducer } from "react";
import axios from "axios";
import UserContext from "./UserContext";
import UserReducer from "./UserReducer";
import {
  GET_USERS,
  GET_PROFILE,
  CREATE_USER,
  UPDATE_USER,
  DELETE_USER,
  SET_MODAL_DATA,
} from "../Types";

const UserState = (props) => {
  const initialState = {
    users: [],
    selectedUser: null,
    modalData: null,
  };

  const apiHeaders = {
    headers: { "x-api-key": "reqres-free-v1" },
  };

  const [state, dispatch] = useReducer(UserReducer, initialState);

  const getUsers = async () => {
    try {
      const res = await axios("https://reqres.in/api/users", apiHeaders);
      dispatch({
        type: GET_USERS,
        payload: res.data.data,
      });
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const getProfile = async (id) => {
    try {
      const res = await axios("https://reqres.in/api/users/" + id, apiHeaders);
      dispatch({
        type: GET_PROFILE,
        payload: res.data.data,
      });
    } catch (error) {
      console.error("Error fetching profile:", error);
    }
  };

  const createUser = async (user) => {
    try {
      const res = await axios.post(
        "https://reqres.in/api/users",
        user,
        apiHeaders
      );

      console.log("Created User:", res);
      dispatch({
        type: CREATE_USER,
        payload: res.data,
      });
      dispatch({
        type: SET_MODAL_DATA,
        payload: { type: "create", data: res.data, status: res.status },
      });
    } catch (error) {
      console.error("Error creating user:", error);
    }
  };

  const updateUser = async (id, user) => {
    try {
      const res = await axios.patch(
        "https://reqres.in/api/users/" + id,
        user,
        apiHeaders
      );

      console.log("Updated User:", res);

      dispatch({
        type: UPDATE_USER,
        payload: { id: id, data: res.data },
      });

      dispatch({
        type: SET_MODAL_DATA,
        payload: { type: "update", data: res.data, status: res.status },
      });
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  const deleteUser = async (id) => {
    try {
      const res = await axios.delete(
        "https://reqres.in/api/users/" + id,
        apiHeaders
      );

      console.log("Deleted User Status:", res.status);
      dispatch({
        type: DELETE_USER,
        payload: id,
      });
      dispatch({
        type: SET_MODAL_DATA,
        payload: { type: "delete", data: { id }, status: res.status },
      });
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  const handleCloseModal = () => {
    dispatch({
      type: SET_MODAL_DATA,
      payload: null,
    });
  };

  return (
    <UserContext.Provider
      value={{
        users: state.users,
        selectedUser: state.selectedUser,
        modalData: state.modalData,
        getUsers,
        getProfile,
        createUser,
        updateUser,
        deleteUser,
        handleCloseModal,
      }}
    >
      {props.children}
    </UserContext.Provider>
  );
};

export default UserState;
