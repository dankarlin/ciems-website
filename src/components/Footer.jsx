import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-5">
      <Container>
        <Row className="g-4">
          <Col lg={4}>
            <h5 className="fw-bold mb-3">CIEMS</h5>
            <p className="mb-4">
              Center for International Emergency Medical Services - Advancing emergency 
              healthcare worldwide through research, education, and partnerships.
            </p>
            <p className="small text-muted">
              501(c)(3) Nonprofit Organization<br />
              Founded in 2006
            </p>
          </Col>
          
          <Col lg={2}>
            <h6 className="fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#hero" className="text-light text-decoration-none">Home</a>
              </li>
              <li className="mb-2">
                <a href="#about" className="text-light text-decoration-none">About</a>
              </li>
              <li className="mb-2">
                <a href="#projects" className="text-light text-decoration-none">Projects</a>
              </li>
              <li className="mb-2">
                <a href="#contact" className="text-light text-decoration-none">Contact</a>
              </li>
            </ul>
          </Col>

          <Col lg={3}>
            <h6 className="fw-bold mb-3">Our Focus</h6>
            <ul className="list-unstyled">
              <li className="mb-2">Emergency Medical Services</li>
              <li className="mb-2">Healthcare Research</li>
              <li className="mb-2">International Partnerships</li>
              <li className="mb-2">Training & Education</li>
            </ul>
          </Col>

          <Col lg={3}>
            <h6 className="fw-bold mb-3">Contact Info</h6>
            <p className="small mb-2">
              <strong>New York Office:</strong><br />
              447 Broadway 2FL310<br />
              New York, NY 10013
            </p>
            <p className="small mb-2">
              <strong>Phone:</strong> +1 (201) 212-6643
            </p>
            <p className="small mb-3">
              <strong>Email:</strong> info@ciems.org
            </p>
            <Button variant="outline-light" size="sm">
              Newsletter Signup
            </Button>
          </Col>
        </Row>

        <hr className="my-4" />

        <Row className="align-items-center">
          <Col md={6}>
            <p className="small mb-md-0 text-muted">
              © {new Date().getFullYear()} Center for International Emergency Medical Services. 
              All rights reserved.
            </p>
          </Col>
          <Col md={6} className="text-md-end">
            <div className="d-flex justify-content-md-end gap-3">
              <a href="#" className="text-light text-decoration-none small">Privacy Policy</a>
              <a href="#" className="text-light text-decoration-none small">Terms of Use</a>
              <a href="#" className="text-light text-decoration-none small">Accessibility</a>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;