import React from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { Element } from 'react-scroll';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Projects = () => {
  const [titleRef, titleInView] = useScrollAnimation(0.2);
  const [projectsRef, projectsInView] = useScrollAnimation(0.1);
  const [partnershipRef, partnershipInView] = useScrollAnimation(0.2);

  const projects = [
    {
      title: "Emergency Response Curricula Development",
      category: "Education & Training",
      description: "Developing comprehensive, evidence-based curricula for emergency medical services training programs. Our standardized curricula ensure consistent, high-quality education for EMS professionals worldwide.",
      features: [
        "Standardized training modules",
        "Cultural adaptation frameworks",
        "Assessment methodologies",
        "Continuing education programs"
      ],
      status: "Active"
    },
    {
      title: "Clinical Practice Guidelines",
      category: "Standards & Protocols",
      description: "Creating internationally recognized clinical practice guidelines for emergency medical care. These guidelines provide evidence-based protocols for optimal patient outcomes in emergency situations.",
      features: [
        "Evidence-based protocols",
        "Multi-language resources",
        "Regular updates and revisions",
        "Implementation support"
      ],
      status: "Active"
    },
    {
      title: "EMS Consultation Services",
      category: "Consultation & Support",
      description: "Providing expert consultation to healthcare organizations, governments, and NGOs seeking to improve their emergency medical services infrastructure and capabilities.",
      features: [
        "System assessment and analysis",
        "Strategic planning support",
        "Implementation guidance",
        "Quality improvement initiatives"
      ],
      status: "Available"
    },
    {
      title: "Emergency Care Information Systems",
      category: "Technology & Research",
      description: "Developing advanced information systems to collect, analyze, and disseminate critical data for emergency medical services research and quality improvement initiatives.",
      features: [
        "Real-time data collection",
        "Analytics and reporting",
        "Interoperability standards",
        "Research database management"
      ],
      status: "Development"
    },
    {
      title: "Global EMS Research Network",
      category: "Research & Development",
      description: "Establishing a comprehensive research network to study emergency medical services effectiveness, outcomes, and best practices across different healthcare environments worldwide.",
      features: [
        "Multi-site research coordination",
        "Data standardization",
        "Collaborative research protocols",
        "Publication and dissemination"
      ],
      status: "Expanding"
    },
    {
      title: "Community Emergency Preparedness",
      category: "Community Outreach",
      description: "Developing community-based emergency preparedness programs that enhance local capacity for emergency response and disaster management in vulnerable populations.",
      features: [
        "Community assessment tools",
        "Local training programs",
        "Resource development",
        "Sustainability planning"
      ],
      status: "Planning"
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'success';
      case 'Available': return 'primary';
      case 'Development': return 'warning';
      case 'Expanding': return 'info';
      case 'Planning': return 'secondary';
      default: return 'secondary';
    }
  };

  return (
    <Element name="projects">
      <section className="py-5">
        <Container>
          <Row className="justify-content-center mb-5">
            <Col lg={8} className="text-center">
              <div ref={titleRef} className={titleInView ? 'animate-fade-in-up' : ''}>
                <h2 className="display-5 fw-bold text-primary mb-4">Our Projects</h2>
                <p className="lead">
                  CIEMS leads innovative projects that advance emergency medical services through 
                  research, education, consultation, and technology development.
                </p>
              </div>
            </Col>
          </Row>

          <div ref={projectsRef}>
            <Row className="g-4">
              {projects.map((project, index) => (
                <Col lg={6} key={index}>
                  <Card className={`h-100 border-0 shadow-sm interactive-card ${projectsInView ? `animate-fade-in-up animate-stagger-${(index % 6) + 1}` : ''}`}>
                  <Card.Body className="p-4">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <Badge bg={getStatusColor(project.status)} className="mb-2 badge-animated">
                        {project.status}
                      </Badge>
                    </div>
                    <Card.Title className="h5 text-primary mb-2">
                      {project.title}
                    </Card.Title>
                    <Card.Subtitle className="mb-3 text-muted">
                      {project.category}
                    </Card.Subtitle>
                    <Card.Text className="mb-4">
                      {project.description}
                    </Card.Text>
                    <div className="mb-4">
                      <h6 className="fw-bold mb-2">Key Features:</h6>
                      <ul className="list-unstyled">
                        {project.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="mb-1">
                            <span className="text-success me-2">✓</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Button variant="outline-primary" size="sm">
                      Learn More
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
            </Row>
          </div>

          <Row className="justify-content-center mt-5">
            <Col lg={8} className="text-center">
              <div ref={partnershipRef} className={partnershipInView ? 'animate-fade-in-up' : ''}>
                <Card className="border-primary interactive-card">
                <Card.Body className="p-5">
                  <h3 className="h4 text-primary mb-4">Partnership Opportunities</h3>
                  <p className="mb-4">
                    CIEMS is actively seeking partnerships with organizations that share our commitment 
                    to improving emergency medical services worldwide. We welcome collaboration from:
                  </p>
                  <Row className="g-3 mb-4">
                    <Col md={6}>
                      <div className="text-start">
                        <p className="mb-2"><strong>Healthcare Organizations</strong></p>
                        <p className="mb-2"><strong>Academic Institutions</strong></p>
                        <p className="mb-2"><strong>Government Agencies</strong></p>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="text-start">
                        <p className="mb-2"><strong>NGOs and Nonprofits</strong></p>
                        <p className="mb-2"><strong>Technology Companies</strong></p>
                        <p className="mb-2"><strong>Research Organizations</strong></p>
                      </div>
                    </Col>
                  </Row>
                  <Button variant="primary" size="lg" href="#contact">
                    Explore Partnership
                  </Button>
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

export default Projects;