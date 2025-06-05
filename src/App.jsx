import React from 'react';
import { Container, Navbar, Nav } from 'react-bootstrap';
import { Link, animateScroll as scroll } from 'react-scroll';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar bg="light" expand="lg" fixed="top" className="shadow-sm">
        <Container>
          <Navbar.Brand href="#home" className="fw-bold text-primary">
            CIEMS
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link as={Link} to="hero" smooth={true} duration={500}>
                Home
              </Nav.Link>
              <Nav.Link as={Link} to="about" smooth={true} duration={500}>
                About
              </Nav.Link>
              <Nav.Link as={Link} to="projects" smooth={true} duration={500}>
                Projects
              </Nav.Link>
              <Nav.Link as={Link} to="contact" smooth={true} duration={500}>
                Contact
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Hero />
      <About />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
