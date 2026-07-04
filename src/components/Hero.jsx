import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Element } from 'react-scroll';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Hero = () => {
  const [logoRef, logoInView] = useScrollAnimation(0.1);
  const [titleRef, titleInView] = useScrollAnimation(0.1);
  const [descRef, descInView] = useScrollAnimation(0.1);
  const [buttonsRef, buttonsInView] = useScrollAnimation(0.1);

  return (
    <Element name="hero">
      <section 
        className="hero-section bg-primary text-white py-5" 
        style={{ marginTop: '76px', minHeight: '70vh' }}
        role="banner"
        aria-labelledby="hero-title"
      >
        <Container className="h-100 d-flex align-items-center">
          <Row className="w-100 text-center">
            <Col>
              <header>
                <div 
                  ref={logoRef}
                  className={`mb-4 ${logoInView ? 'animate-scale-in' : ''}`}
                >
                  <picture>
                    <source srcSet="CIEMS_Logo.webp" type="image/webp" />
                    <img 
                      src="CIEMS_Logo.png" 
                      alt="CIEMS - Center for International Emergency Medical Services Logo" 
                      className="mb-3 hero-logo animate-float"
                      style={{ maxHeight: '120px', width: 'auto' }}
                      loading="eager"
                      decoding="async"
                      width="120"
                      height="120"
                      fetchPriority="high"
                    />
                  </picture>
                </div>
                <h1 
                  id="hero-title"
                  ref={titleRef}
                  className={`display-4 fw-bold mb-4 ${titleInView ? 'animate-fade-in-up animate-stagger-1' : ''}`}
                >
                  Center for International<br />Emergency Medical Services
                </h1>
                <p 
                  ref={descRef}
                  className={`lead mb-4 fs-4 ${descInView ? 'animate-fade-in-up animate-stagger-2' : ''}`}
                  role="doc-subtitle"
                >
                  Advancing emergency medical services globally through research, development, and strategic partnerships
                </p>
                <p className={`mb-5 fs-5 ${descInView ? 'animate-fade-in-up animate-stagger-3' : ''}`}>
                  A 501(c)(3) nonprofit organization dedicated to improving emergency healthcare worldwide since 2006
                </p>
              </header>
              <nav 
                ref={buttonsRef}
                className={buttonsInView ? 'animate-fade-in-up animate-stagger-4' : ''}
                aria-label="Hero call-to-action buttons"
              >
                <Button 
                  variant="light" 
                  size="lg" 
                  className="me-3 mb-3"
                  href="#about"
                  aria-describedby="hero-title"
                >
                  Learn More
                </Button>
                <Button 
                  variant="outline-light" 
                  size="lg"
                  className="mb-3"
                  href="#contact"
                  aria-describedby="hero-title"
                >
                  Get Involved
                </Button>
              </nav>
            </Col>
          </Row>
        </Container>
      </section>
    </Element>
  );
};

export default Hero;