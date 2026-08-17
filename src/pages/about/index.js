import React from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col, Spinner } from "react-bootstrap";
import { useFetchData } from "../../service/data_service";
import { Skeleton, SkeletonText } from "../../components/Skeleton";
import ErrorMessage from "../../components/ErrorMessage";

export const About = () => {
  const { data, loading, error, retry } = useFetchData();

  if (loading) {
    return (
      <Container className="About-header pb-5">
        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="8">
            <Skeleton className="skeleton-title" style={{ height: '3.5rem', width: '40%' }} />
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>
        <Row className="sec_sp">
          <Col lg="5"><Skeleton className="skeleton-title" /></Col>
          <Col lg="7"><SkeletonText lines={4} /></Col>
        </Row>
        <Row className="sec_sp">
          <Col lg="4"><Skeleton className="skeleton-title" /></Col>
          <Col lg="8"><Skeleton className="skeleton-rect" style={{ height: '400px' }} /></Col>
        </Row>
      </Container>
    );
  }

  if (error) return <ErrorMessage message={error} retry={retry} />;

  if (!data || !data.personal_data) {
    return (
      <Container className="text-center py-5">
        <h3>Information is currently unavailable.</h3>
      </Container>
    );
  }

  return (
    <HelmetProvider>
      <Container className="About-header pb-5">
        <Helmet>
          <meta charSet="utf-8" />
          <title> About | {data.personal_data.name}</title>
          <meta name="description" content={data.personal_data.desc?.[0] || "Learn more about Tejas Gathekar, his experience and skills in mobile development."} />
          <meta property="og:title" content={`About | ${data.personal_data.name}`} />
          <meta property="og:description" content={data.personal_data.desc?.[0]} />
        </Helmet>
        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="8">
            <h1 className="display-4 mb-4">About me</h1>
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>
        <Row className="sec_sp">
          <Col lg="5">
            <h3 className="color_sec py-4">{data.personal_data.name}</h3>
          </Col>
          <Col lg="7" className="d-flex align-items-center">
            <div>{data.personal_data.desc?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          </Col>
        </Row>
        <Row className=" sec_sp">
          <Col lg="4">
            <p className="section-kicker">The journey</p>
            <h3 className="color_sec py-2">Experience that ships</h3>
          </Col>
          <Col lg="8">
            <div className="experience-timeline">
              {data.experience.map((item) => (
                <article className="experience-card" key={item.name}>
                  <div className="experience-period">{item.from} — {item.to}</div>
                  <div>
                    <h4>{item.name}</h4>
                    <p className="experience-role">{item.designation}</p>
                    <ul className="experience-list">
                      {item.desc?.map((detail) => <li key={detail}>{detail}</li>)}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </Col>
        </Row>
        <Row className="sec_sp">
          <Col lg="5">
            <h3 className="color_sec py-4">Skills</h3>
          </Col>
          <Col lg="7">
            {Object.entries(data.skills || {}).map(([category, items]) => {
              return (
                <div key={category} className="skill-group">
                  <h3 className="progress-title">{category}</h3>
                  <div className="skill-tags">
                    {items.map((skill) => <span key={skill}>{skill}</span>)}
                  </div>
                </div>
              );
            })}
          </Col>
        </Row>
        <Row className="sec_sp">
          <Col lg="5">
            <h3 className="color_sec py-4">Certifications &amp; achievements</h3>
          </Col>
          <Col lg="7">
            <h5 className="service__title">Certifications</h5>
            <ul className="detail-list">
              {data.certifications?.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <h5 className="service__title mt-4">Achievements</h5>
            <ul className="detail-list">
              {data.achievements?.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </Col>
        </Row>
      </Container>
    </HelmetProvider>
  );
};
