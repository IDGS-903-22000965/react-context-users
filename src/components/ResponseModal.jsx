import React, { useContext } from "react";
import { Modal, Button } from "react-bootstrap";
import UserContext from "../context/User/UserContext";

const ResponseModal = () => {
  const { modalData, handleCloseModal } = useContext(UserContext);

  const isShow = !!modalData;
  const { type, data, status } = modalData || {};

  return (
    <Modal show={isShow} onHide={handleCloseModal} centered>
      <Modal.Header closeButton>
        <Modal.Title>Response</Modal.Title>
        <strong className="ms-3">Status: {status}</strong>
      </Modal.Header>
      <Modal.Body>
        {type === "delete" ? (
          <p>User deleted successfully. (Status: {status})</p>
        ) : (
          <pre>{JSON.stringify(data, null, 2)}</pre>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleCloseModal}>
          OK
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ResponseModal;
