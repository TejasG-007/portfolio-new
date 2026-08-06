import React from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col, Spinner } from "react-bootstrap";
import { FaCodeBranch } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import { useFetchData } from "../../service/data_service";

export const Portfolio = () => {
  const { data, loading, error } = useFetchData();
  if (loading) {
    return (
      <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
        <Spinner animation="border" variant="success" />
      </Container>
    );
  }
  if (error) return <p className="text-danger">⚠ {error}</p>;

  return (
    <HelmetProvider>
      <Container className="About-header pb-5">
        <Helmet>
          <meta charSet="utf-8" />
          <title> Portfolio | {data.personal_data.name} </title>
          <meta name="description" content={data.personal_data.desc?.[0] || "Explore the projects and mobile applications built by Tejas Gathekar."} />
          <meta property="og:title" content={`Portfolio | ${data.personal_data.name}`} />
          <meta property="og:description" content="Explore selected mobile engineering works and projects." />
        </Helmet>
        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="8">
            <p className="section-kicker">Selected work</p>
            <h1 className="display-4 mb-2">Built for the real world.</h1>
            <p className="portfolio-intro">Mobile products, enterprise workflows, and open-source tools designed to feel dependable in people’s hands.</p>
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>
        <div className="mb-5 po_items_ho">
          {data.project_data.map((item, i) => {
            return (
              <article key={i} className="project-card">
                {item.images?.[0] && item.images[0] !== "YOUR_PROJECT_IMAGE" ? (
                  <div className="project-media"><img src={item.images[0]} alt={`${item.name} preview`} /></div>
                ) : (
                  <div className={`project-placeholder project-gradient-${i % 4}`} aria-label={`${item.name} project`}>
                    <span className="project-number">0{i + 1}</span>
                    <strong>{item.desc_short}</strong>
                  </div>
                )}
                <div className="project-summary">
                  <span className="project-label">{item.tech_stack?.[0] || "Mobile engineering"}</span>
                  <h4>{item.name}</h4>
                  <p>{item.desc}</p>
                  <div className="tech-stack">
                    {item.tech_stack?.map((tech) => <span key={tech}>{tech}</span>)}
                  </div>
                </div>
                <div className="project-links">
                  {item.git_link && <a href={item.git_link} target="_blank" rel="noopener noreferrer"><FaCodeBranch /> Source</a>}
                  {item.web_link && <a href={item.web_link} target="_blank" rel="noopener noreferrer">Live project <FiExternalLink /></a>}
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </HelmetProvider>
  );
};
