import React from 'react';
import './Header.css';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { GiMusicalNotes } from "react-icons/gi";
import { Link } from 'react-router-dom';

export default function Headers() {
  return (
    <Navbar className='head' expand="lg" sticky="top">
      <Container className='p-2'>
        <Navbar.Brand href="#home" className='texts'>
          <GiMusicalNotes className="me-2 texts" />
           AURELIUM
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav"/>
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto pe-5">
            <Nav.Link as={Link} to="/" className='texts'>Home</Nav.Link>
            <Nav.Link as={Link} to="/about" className='texts'>About</Nav.Link>
            <Nav.Link as={Link} to="/community" className='texts'>Community</Nav.Link>
            <Nav.Link as={Link} to="/contact" className='texts'>Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
