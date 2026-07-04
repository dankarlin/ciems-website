import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Element } from 'react-scroll';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import AnimatedCounter from './AnimatedCounter';

const About = () => {
  const [titleRef, titleInView] = useScrollAnimation(0.2);
  const [cardsRef, cardsInView] = useScrollAnimation(0.1);
  const [missionRef, missionInView] = useScrollAnimation(0.2);
  const [statsRef, statsInView] = useScrollAnimation(0.3);

  return (
    <Element name="about">
      <section className="py-5 bg-light">
        <Container>
          <Row className="justify-content-center mb-5">
            <Col lg={8} className="text-center">
              <div ref={titleRef} className={titleInView ? 'animate-fade-in-up' : ''}>
                <h2 className="display-5 fw-bold text-primary mb-4">About CIEMS</h2>
                <p className="lead">
                  The Center for International Emergency Medical Services is dedicated to advancing emergency 
                  medical care on a global scale through innovative research, comprehensive development programs, 
                  and strategic international partnerships.
                </p>
              </div>
            </Col>
          </Row>

          <div ref={cardsRef}>
            <Row className="g-4 mb-5">
              <Col md={6} lg={3}>
                <Card className={`h-100 border-0 shadow-sm interactive-card ${cardsInView ? 'animate-fade-in-up animate-stagger-1' : ''}`}>
                  <Card.Body className="text-center p-4">
                    <div className="display-6 text-primary mb-3 animate-float">🌍</div>
                    <Card.Title className="h5">Global Reach</Card.Title>
                    <Card.Text>
                      Operating internationally with offices in Colorado and New York, 
                      serving communities worldwide.
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={6} lg={3}>
                <Card className={`h-100 border-0 shadow-sm interactive-card ${cardsInView ? 'animate-fade-in-up animate-stagger-2' : ''}`}>
                  <Card.Body className="text-center p-4">
                    <div className="display-6 text-primary mb-3 animate-float">🔬</div>
                    <Card.Title className="h5">Research Focus</Card.Title>
                    <Card.Text>
                      Conducting cutting-edge research in emergency medical services 
                      and healthcare delivery systems.
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={6} lg={3}>
                <Card className={`h-100 border-0 shadow-sm interactive-card ${cardsInView ? 'animate-fade-in-up animate-stagger-3' : ''}`}>
                  <Card.Body className="text-center p-4">
                    <div className="display-6 text-primary mb-3 animate-float">🤝</div>
                    <Card.Title className="h5">Partnerships</Card.Title>
                    <Card.Text>
                      Building strategic alliances with organizations committed 
                      to improving emergency healthcare outcomes.
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={6} lg={3}>
                <Card className={`h-100 border-0 shadow-sm interactive-card ${cardsInView ? 'animate-fade-in-up animate-stagger-4' : ''}`}>
                  <Card.Body className="text-center p-4">
                    <div className="display-6 text-primary mb-3 animate-float">📊</div>
                    <Card.Title className="h5">Data Systems</Card.Title>
                    <Card.Text>
                      Developing advanced information systems to support 
                      evidence-based emergency medical practices.
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </div>

          <div ref={statsRef} className={`mb-5 ${statsInView ? 'animate-slide-in' : ''}`}>
            <Row className="justify-content-center stats-section py-5 rounded">
              <Col lg={10}>
                <Row className="text-center">
                  <Col md={3} className="stat-item">
                    <div className="stat-number">
                      {statsInView && <AnimatedCounter end={18} duration={2000} />}
                    </div>
                    <div className="stat-label">Years of Service</div>
                  </Col>
                  <Col md={3} className="stat-item">
                    <div className="stat-number">
                      {statsInView && <AnimatedCounter end={4} suffix="+" duration={2000} />}
                    </div>
                    <div className="stat-label">Countries Served</div>
                  </Col>
                  <Col md={3} className="stat-item">
                    <div className="stat-number">
                      {statsInView && <AnimatedCounter end={100} suffix="+" duration={2000} />}
                    </div>
                    <div className="stat-label">Research Projects</div>
                  </Col>
                  <Col md={3} className="stat-item">
                    <div className="stat-number">
                      {statsInView && <AnimatedCounter end={10} suffix="+" duration={2000} />}
                    </div>
                    <div className="stat-label">Partner Organizations</div>
                  </Col>
                </Row>
              </Col>
            </Row>
          </div>

          <Row className="justify-content-center">
            <Col lg={10}>
              <div ref={missionRef} className={missionInView ? 'animate-fade-in-up' : ''}>
                <Card className="border-0 shadow interactive-card">
                  <Card.Body className="p-5">
                    <h2 className="h4 text-primary mb-4">Our Mission</h2>
                    <p className="mb-4">
                      CIEMS is committed to enhancing emergency medical services through evidence-based research, 
                      innovative technology solutions, and collaborative partnerships. We work to bridge the gap 
                      between advanced emergency care capabilities and underserved communities worldwide.
                    </p>
                    <p className="mb-4">
                      Since our founding in 2006, we have focused on developing sustainable solutions that improve 
                      emergency response times, enhance care quality, and build local capacity in emergency medical 
                      services across diverse healthcare environments.
                    </p>
                    <p className="mb-0">
                      Our multidisciplinary approach combines clinical expertise, technology innovation, and 
                      policy development to create lasting improvements in emergency healthcare delivery systems.
                    </p>
                  </Card.Body>
                </Card>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </Element>
  );
};

export default About;