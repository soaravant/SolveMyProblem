import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';

function AppNavbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand as={NavLink} to="/">solveMyProblem</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            {user && (
              <>
                <Nav.Link as={NavLink} to="/">Dashboard</Nav.Link>
                <Nav.Link as={NavLink} to="/submissions">My Submissions</Nav.Link>
                <Nav.Link as={NavLink} to="/credits">Add Credits</Nav.Link>
                <Nav.Link as={NavLink} to="/new-submission">New Submission</Nav.Link>
                <Nav.Link as={NavLink} to="/analytics">Analytics</Nav.Link>
              </>
            )}
          </Nav>
          <Nav>
            {user ? (
              <Button variant="outline-light" onClick={logout}>Logout</Button>
            ) : (
              <Nav.Link as={NavLink} to="/login">Login</Nav.Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;