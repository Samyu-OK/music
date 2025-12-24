import React from 'react';
import './Footer.css';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Nav from 'react-bootstrap/Nav';
import { GiMusicalNotes } from 'react-icons/gi';
import { FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { FaPhoneAlt } from "react-icons/fa";
import { MdMailOutline } from "react-icons/md";
import Buttons from './Buttons';
import { IoMusicalNoteSharp } from "react-icons/io5";

export default function Footer() {
  return (
    <footer className="footer mt-auto py-4">
      <Container>
        <Row className="align-items-center text-center text-md-start">
          <Col md={4} className="mb-3 mb-md-0">
            <h5 className="mb-1">
              <GiMusicalNotes className="me-2" />
               AURELIUM
            </h5>
            <small className="text-light">
              Feel the rhythm. Share the vibe.
            </small>
            <br></br>
            <br></br>
            <h2 className='fs-5 me-5'>Quick Links</h2>
            <Nav className="justify-content-start d-block">
              <Nav.Link as={Link} to="/"><IoMusicalNoteSharp />Home</Nav.Link>
              <Nav.Link as={Link} to="/about"><IoMusicalNoteSharp />About</Nav.Link>
              <Nav.Link as={Link} to="/community"> <IoMusicalNoteSharp />Community</Nav.Link>
              <Nav.Link as={Link} to="/contact"><IoMusicalNoteSharp />Contact</Nav.Link>
            </Nav>
            <div className='social-icon'>
            <a href="/" className="me-3"><FaInstagram /></a>
            <a href="/" className="me-3"><FaTwitter /></a>
            <a href="/"><FaYoutube /></a>
            </div>
          </Col>
          
          <Col md={4} className="mb-3 mb-md-0">
          <br></br>
          <br></br>
            <h2 className='fs-5 me-5'>Get In Touch</h2>
            <br></br>
            <p> <FaPhoneAlt  className='me-2'/>+91 9836754321</p>
            <p> <MdMailOutline className='me-2'/>info@aurelium.com</p>
            <Buttons note={"Request a Quote"}/>
          </Col>
          <Col md={4} className="text-md-start">
            <iframe title="Google Map - New York Location" className="frame"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.185928021986!2d80.2184472148215!3d13.00666249083008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267709aa40a7d%3A0xca348695fc512750!2sGuindy%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1733720000000" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"/>
          </Col>

        </Row>
        <hr className="my-3" />
        <Row>
          <Col className="text-center">
            <small className="text-light">
              ©2025 AURELIUM. All rights reserved.
            </small>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}
