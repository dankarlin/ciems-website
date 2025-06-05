import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Element } from 'react-scroll';

const About = () => {
  return (
    <Element name="about">
      <section className="py-5 bg-light">
        <Container>
          <Row className="justify-content-center mb-5">
            <Col lg={8} className="text-center">
              <h2 className="display-5 fw-bold text-primary mb-4">About CIEMS</h2>
              <p className="lead">
                The Center for International Emergency Medical Services is dedicated to advancing emergency 
                medical care on a global scale through innovative research, comprehensive development programs, 
                and strategic international partnerships.
              </p>
            </Col>
          </Row>

          <Row className="g-4 mb-5">
            <Col md={6} lg={3}>
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body className="text-center p-4">
                  <div className="display-6 text-primary mb-3">🌍</div>
                  <Card.Title className="h5">Global Reach</Card.Title>
                  <Card.Text>
                    Operating internationally with offices in Colorado and New York, 
                    serving communities worldwide.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} lg={3}>
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body className="text-center p-4">
                  <div className="display-6 text-primary mb-3">🔬</div>
                  <Card.Title className="h5">Research Focus</Card.Title>
                  <Card.Text>
                    Conducting cutting-edge research in emergency medical services 
                    and healthcare delivery systems.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} lg={3}>
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body className="text-center p-4">
                  <div className="display-6 text-primary mb-3">🤝</div>
                  <Card.Title className="h5">Partnerships</Card.Title>
                  <Card.Text>
                    Building strategic alliances with organizations committed 
                    to improving emergency healthcare outcomes.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} lg={3}>
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body className="text-center p-4">
                  <div className="display-6 text-primary mb-3">📊</div>
                  <Card.Title className="h5">Data Systems</Card.Title>
                  <Card.Text>
                    Developing advanced information systems to support 
                    evidence-based emergency medical practices.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <Row className="justify-content-center">
            <Col lg={10}>
              <Card className="border-0 shadow">
                <Card.Body className="p-5">
                  <h3 className="h4 text-primary mb-4">Our Mission</h3>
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
            </Col>
          </Row>
        </Container>
      </section>
    </Element>
  );
};

export default About;