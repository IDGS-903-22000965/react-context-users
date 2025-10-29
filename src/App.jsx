import React from "react";
import UserList from "./components/UserList";
import Profile from "./components/Profile";
import Formulario from "./components/Formulario";
import ResponseModal from "./components/ResponseModal"; // El modal se mantiene
import UserState from "./context/User/UserState";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col } from "react-bootstrap";

const App = () => {
  return (
    <UserState>
      <Container className="p-4">
        <header>
          <h1>React Context</h1>
        </header>
        <Row>
          <Col md={12}>
            <Formulario />
          </Col>
        </Row>
        <Row className="mt-4">
          <Col md={7}>
            <UserList />
          </Col>
          <Col md={5}>
            <Profile />
          </Col>
        </Row>
      </Container>
      <ResponseModal />
    </UserState>
  );
};

export default App;
