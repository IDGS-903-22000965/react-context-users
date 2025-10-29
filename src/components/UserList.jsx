import React, { useEffect, useContext } from "react";
import UserContext from "../context/User/UserContext";
import { Button } from "react-bootstrap";

const UserList = () => {
  const { users, getUsers, getProfile, deleteUser } = useContext(UserContext);

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div className="list-group h-100">
      {users.map((user) => (
        <div
          key={user.id}
          className="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
        >
          <div
            onClick={() => getProfile(user.id)}
            style={{ cursor: "pointer", flex: 1 }}
            className="d-flex align-items-center"
          >
            <img
              src={user.avatar}
              className="img-fluid mr-4 rounded-circle"
              width="70"
              alt="avatar"
              style={{ marginRight: "15px" }}
            />
            <p className="mb-0">
              {user.first_name} {user.last_name}
            </p>
          </div>
          <Button
            variant="danger"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              deleteUser(user.id);
            }}
          >
            Delete
          </Button>
        </div>
      ))}
    </div>
  );
};

export default UserList;
