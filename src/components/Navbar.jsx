import React from 'react';
import { Navbar, Container } from 'react-bootstrap';

const TopNavbar = () => {
  return (
    <Navbar bg="light" expand="lg" className="top-navbar">
      <Container fluid>
        <div className="navbar-actions">
          <button className="action-btn green">Action 1</button>
          <button className="action-btn blue">Action 2</button>
          <button className="action-btn orange">Action 3</button>
          <button className="action-btn purple">Action 4</button>
        </div>
        <div className="navbar-controls">
          <span>English</span>
          <span>Eng Gregory Steve Admin</span>
        </div>
      </Container>
    </Navbar>
  );
};

export default TopNavbar;
