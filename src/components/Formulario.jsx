import React, { useState, useContext, useEffect } from "react";
import { Button, Col, Container, Form, Row, Stack } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import UserContext from "../context/User/UserContext";

const Formulario = () => {
  const { createUser, updateUser, selectedUser } = useContext(UserContext);

  const [formData, setFormData] = useState({
    name: "",
    job: "",
  });

  useEffect(() => {
    if (selectedUser) {
      setFormData({
        name: `${selectedUser.first_name} ${selectedUser.last_name}`,
        job: "",
      });
    } else {
      setFormData({ name: "", job: "" });
    }
  }, [selectedUser]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAdd = (e) => {
    e.preventDefault();
    createUser(formData);
    setFormData({ name: "", job: "" });
  };

  const handleModify = (e) => {
    e.preventDefault();
    if (selectedUser) {
      updateUser(selectedUser.id, formData);
    }
  };

  return (
    <Container className="card card-body">
      <Form>
        <Row>
          <Col md>
            <Form.Group>
              <Form.Label>Name: </Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter name"
              />
            </Form.Group>
            <Stack direction="horizontal" gap={2} className="mt-3">
              <Button variant="success" type="button" onClick={handleAdd}>
                Add
              </Button>
            </Stack>
          </Col>
          <Col md>
            <Form.Group>
              <Form.Label>Job: </Form.Label>
              <Form.Control
                type="text"
                name="job"
                value={formData.job}
                onChange={handleChange}
                placeholder="Enter job"
              />
            </Form.Group>
            <Stack direction="horizontal" gap={2} className="mt-3">
              <Button
                variant="primary"
                type="button"
                onClick={handleModify}
                disabled={!selectedUser}
              >
                Modify
              </Button>
            </Stack>
          </Col>
        </Row>
      </Form>
    </Container>
  );
};

export default Formulario;
