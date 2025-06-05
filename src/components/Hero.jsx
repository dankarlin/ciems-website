import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Element } from 'react-scroll';

const Hero = () => {
  return (
    <Element name="hero">
      <section className="hero-section bg-primary text-white py-5" style={{ marginTop: '76px', minHeight: '90vh' }}>
        <Container className="h-100 d-flex align-items-center">
          <Row className="w-100 text-center">
            <Col>
              <div className="mb-4">
                <img 
                  src="/CIEMS_Logo.png" 
                  alt="CIEMS Logo" 
                  className="mb-3"
                  style={{ maxHeight: '120px', width: 'auto' }}
                />
              </div>
              <h1 className="display-3 fw-bold mb-4">
                Center for International Emergency Medical Services
              </h1>
              <p className="lead mb-4 fs-4">
                Advancing emergency medical services globally through research, development, and strategic partnerships
              </p>
              <p className="mb-5 fs-5">
                A 501(c)(3) nonprofit organization dedicated to improving emergency healthcare worldwide since 2006
              </p>
              <Button 
                variant="light" 
                size="lg" 
                className="me-3 mb-3"
                href="#about"
              >
                Learn More
              </Button>
              <Button 
                variant="outline-light" 
                size="lg"
                className="mb-3"
                href="#contact"
              >
                Get Involved
              </Button>
            </Col>
          </Row>
        </Container>
      </section>
    </Element>
  );
};

export default Hero;