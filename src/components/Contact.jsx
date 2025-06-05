import React from 'react';
import { Container, Row, Col, Card, Button, Form } from 'react-bootstrap';
import { Element } from 'react-scroll';

const Contact = () => {
  return (
    <Element name="contact">
      <section className="py-5 bg-light">
        <Container>
          <Row className="justify-content-center mb-5">
            <Col lg={8} className="text-center">
              <h2 className="display-5 fw-bold text-primary mb-4">Contact Us</h2>
              <p className="lead">
                Ready to collaborate or learn more about our work? We'd love to hear from you.
              </p>
            </Col>
          </Row>

          <Row className="g-4">
            <Col lg={6}>
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body className="p-4">
                  <h3 className="h4 text-primary mb-4">Get in Touch</h3>
                  <Form>
                    <Row className="g-3">
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label>First Name</Form.Label>
                          <Form.Control type="text" placeholder="Enter your first name" />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label>Last Name</Form.Label>
                          <Form.Control type="text" placeholder="Enter your last name" />
                        </Form.Group>
                      </Col>
                      <Col xs={12}>
                        <Form.Group>
                          <Form.Label>Email</Form.Label>
                          <Form.Control type="email" placeholder="Enter your email address" />
                        </Form.Group>
                      </Col>
                      <Col xs={12}>
                        <Form.Group>
                          <Form.Label>Organization</Form.Label>
                          <Form.Control type="text" placeholder="Enter your organization name" />
                        </Form.Group>
                      </Col>
                      <Col xs={12}>
                        <Form.Group>
                          <Form.Label>Subject</Form.Label>
                          <Form.Select>
                            <option>Select a topic</option>
                            <option>Partnership Opportunities</option>
                            <option>Research Collaboration</option>
                            <option>Consultation Services</option>
                            <option>Training Programs</option>
                            <option>General Inquiry</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col xs={12}>
                        <Form.Group>
                          <Form.Label>Message</Form.Label>
                          <Form.Control 
                            as="textarea" 
                            rows={4} 
                            placeholder="Tell us about your interest in CIEMS and how we can help..."
                          />
                        </Form.Group>
                      </Col>
                      <Col xs={12}>
                        <Button variant="primary" size="lg" className="w-100">
                          Send Message
                        </Button>
                      </Col>
                    </Row>
                  </Form>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={6}>
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body className="p-4">
                  <h3 className="h4 text-primary mb-4">Contact Information</h3>
                  
                  <div className="mb-4">
                    <h5 className="fw-bold mb-3">New York Office</h5>
                    <div className="d-flex align-items-start mb-3">
                      <div className="text-primary me-3">📍</div>
                      <div>
                        <strong>Address:</strong><br />
                        447 Broadway 2FL310<br />
                        New York, NY 10013
                      </div>
                    </div>
                    <div className="d-flex align-items-center mb-3">
                      <div className="text-primary me-3">📞</div>
                      <div>
                        <strong>Phone:</strong> +1 (201) 212-6643
                      </div>
                    </div>
                    <div className="d-flex align-items-center mb-4">
                      <div className="text-primary me-3">📧</div>
                      <div>
                        <strong>Email:</strong> info@ciems.org
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h5 className="fw-bold mb-3">Colorado Office</h5>
                    <div className="d-flex align-items-start mb-3">
                      <div className="text-primary me-3">📍</div>
                      <div>
                        <strong>Address:</strong><br />
                        Colorado Operations Center<br />
                        (Contact us for specific location)
                      </div>
                    </div>
                  </div>

                  <div className="border-top pt-4">
                    <h5 className="fw-bold mb-3">Office Hours</h5>
                    <p className="mb-2"><strong>Monday - Friday:</strong> 9:00 AM - 5:00 PM EST</p>
                    <p className="mb-2"><strong>Emergency Consultations:</strong> Available 24/7</p>
                    <p className="text-muted small">
                      For urgent matters, please indicate "URGENT" in your message subject line.
                    </p>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <Row className="justify-content-center mt-5">
            <Col lg={10}>
              <Card className="border-primary">
                <Card.Body className="p-4 text-center">
                  <h4 className="text-primary mb-3">Join Our Mission</h4>
                  <p className="mb-4">
                    Interested in supporting our work? There are many ways to get involved with CIEMS, 
                    from research collaborations to volunteer opportunities and financial support.
                  </p>
                  <div className="d-flex flex-wrap justify-content-center gap-3">
                    <Button variant="primary">Research Collaboration</Button>
                    <Button variant="outline-primary">Volunteer Opportunities</Button>
                    <Button variant="outline-primary">Support Our Work</Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </Element>
  );
};

export default Contact;