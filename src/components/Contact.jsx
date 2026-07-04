import React from 'react';
import { Container, Row, Col, Card, Button, Form } from 'react-bootstrap';
import { Element } from 'react-scroll';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Contact = () => {
  const [titleRef, titleInView] = useScrollAnimation(0.2);
  const [formRef, formInView] = useScrollAnimation(0.2);
  const [infoRef, infoInView] = useScrollAnimation(0.2);
  const [joinRef, joinInView] = useScrollAnimation(0.3);

  return (
    <Element name="contact">
      <section className="py-5 bg-light">
        <Container>
          <Row className="justify-content-center mb-5">
            <Col lg={8} className="text-center">
              <div ref={titleRef} className={titleInView ? 'animate-fade-in-up' : ''}>
                <h2 className="display-5 fw-bold text-primary mb-4">Contact Us</h2>
                <p className="lead">
                  Ready to collaborate or learn more about our work? We'd love to hear from you.
                </p>
              </div>
            </Col>
          </Row>

          <Row className="g-4">
            <Col lg={6}>
              <div ref={formRef} className={formInView ? 'animate-fade-in-left' : ''}>
                <Card className="h-100 border-0 shadow-sm interactive-card">
                  <Card.Body className="p-4">
                    <h3 className="h4 text-primary mb-4">Get in Touch</h3>
                    <Form role="form" aria-labelledby="contact-form-title">
                      <Row className="g-3">
                        <Col md={6}>
                          <Form.Group>
                            <Form.Label htmlFor="firstName">First Name</Form.Label>
                            <Form.Control 
                              id="firstName"
                              type="text" 
                              placeholder="Enter your first name"
                              required
                              aria-required="true"
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group>
                            <Form.Label htmlFor="lastName">Last Name</Form.Label>
                            <Form.Control 
                              id="lastName"
                              type="text" 
                              placeholder="Enter your last name"
                              required
                              aria-required="true"
                            />
                          </Form.Group>
                        </Col>
                        <Col xs={12}>
                          <Form.Group>
                            <Form.Label htmlFor="email">Email</Form.Label>
                            <Form.Control 
                              id="email"
                              type="email" 
                              placeholder="Enter your email address"
                              required
                              aria-required="true"
                              aria-describedby="email-help"
                            />
                            <Form.Text id="email-help" className="text-muted">
                              We'll never share your email with anyone else.
                            </Form.Text>
                          </Form.Group>
                        </Col>
                        <Col xs={12}>
                          <Form.Group>
                            <Form.Label htmlFor="organization">Organization</Form.Label>
                            <Form.Control 
                              id="organization"
                              type="text" 
                              placeholder="Enter your organization name"
                            />
                          </Form.Group>
                        </Col>
                        <Col xs={12}>
                          <Form.Group>
                            <Form.Label htmlFor="subject">Subject</Form.Label>
                            <Form.Select 
                              id="subject"
                              required
                              aria-required="true"
                            >
                              <option value="">Select a topic</option>
                              <option value="partnership">Partnership Opportunities</option>
                              <option value="research">Research Collaboration</option>
                              <option value="consultation">Consultation Services</option>
                              <option value="training">Training Programs</option>
                              <option value="general">General Inquiry</option>
                            </Form.Select>
                          </Form.Group>
                        </Col>
                        <Col xs={12}>
                          <Form.Group>
                            <Form.Label htmlFor="message">Message</Form.Label>
                            <Form.Control 
                              id="message"
                              as="textarea" 
                              rows={4} 
                              placeholder="Tell us about your interest in CIEMS and how we can help..."
                              required
                              aria-required="true"
                              maxLength={1000}
                              aria-describedby="message-help"
                            />
                            <Form.Text id="message-help" className="text-muted">
                              Maximum 1000 characters.
                            </Form.Text>
                          </Form.Group>
                        </Col>
                        <Col xs={12}>
                          <Button 
                            variant="primary" 
                            size="lg" 
                            className="w-100"
                            type="submit"
                            aria-describedby="submit-help"
                          >
                            Send Message
                          </Button>
                          <Form.Text id="submit-help" className="text-muted d-block mt-2">
                            We typically respond within 24-48 hours.
                          </Form.Text>
                        </Col>
                      </Row>
                    </Form>
                  </Card.Body>
                </Card>
              </div>
            </Col>

            <Col lg={6}>
              <div ref={infoRef} className={infoInView ? 'animate-fade-in-right' : ''}>
                <Card className="h-100 border-0 shadow-sm interactive-card">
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
              </div>
            </Col>
          </Row>

          <Row className="justify-content-center mt-5">
            <Col lg={10}>
              <div ref={joinRef} className={joinInView ? 'animate-fade-in-up' : ''}>
                <Card className="border-primary interactive-card">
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
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </Element>
  );
};

export default Contact;