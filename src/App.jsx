import React, { useState, useEffect } from 'react';
import { Container, Navbar, Nav } from 'react-bootstrap';
import { Link } from 'react-scroll';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';
import './App.css';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <ErrorBoundary>
      <div className="App">
        <Navbar 
          bg={scrolled ? 'white' : 'light'} 
          expand="lg" 
          fixed="top" 
          className={`shadow-sm transition-all ${scrolled ? 'navbar-scrolled' : ''}`}
          role="navigation"
          aria-label="Main navigation"
        >
          <Container>
            <Navbar.Brand 
              href="#home" 
              className="fw-bold text-primary"
              aria-label="CIEMS - Center for International Emergency Medical Services"
            >
              CIEMS
            </Navbar.Brand>
            <Navbar.Toggle 
              aria-controls="basic-navbar-nav" 
              aria-label="Toggle navigation menu"
            />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="ms-auto" role="menubar">
                <Nav.Link 
                  as={Link} 
                  to="hero" 
                  smooth={true} 
                  duration={500}
                  role="menuitem"
                  aria-label="Navigate to Home section"
                >
                  Home
                </Nav.Link>
                <Nav.Link 
                  as={Link} 
                  to="about" 
                  smooth={true} 
                  duration={500}
                  role="menuitem"
                  aria-label="Navigate to About section"
                >
                  About
                </Nav.Link>
                <Nav.Link 
                  as={Link} 
                  to="projects" 
                  smooth={true} 
                  duration={500}
                  role="menuitem"
                  aria-label="Navigate to Projects section"
                >
                  Projects
                </Nav.Link>
                <Nav.Link 
                  as={Link} 
                  to="contact" 
                  smooth={true} 
                  duration={500}
                  role="menuitem"
                  aria-label="Navigate to Contact section"
                >
                  Contact
                </Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <main>
          <Hero />
          <About />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </ErrorBoundary>
  );
}

export default App;
