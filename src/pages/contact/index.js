import React from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col, Spinner } from "react-bootstrap";
import { useFetchData } from "../../service/data_service";

export const ContactUs = () => {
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
      <Container className="pb-5">
        <Helmet>
          <meta charSet="utf-8" />
          <title>{data.personal_data.name} | Contact</title>
          <meta name="description" content={`Get in touch with ${data.personal_data.name} for mobile application development projects.`} />
          <meta property="og:title" content={`Contact | ${data.personal_data.name}`} />
          <meta property="og:description" content="Reach out for collaborations or project inquiries." />
        </Helmet>
        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="8">
            <h1 className="display-4 mb-4">Contact Me</h1>
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>
        <Row className="sec_sp">

          <Col lg="6" className="mb-5">
            <div className="contact-card">
            <p className="section-kicker">Let’s connect</p>
            <h3 className="color_sec mb-3">Have a mobile product in mind?</h3>
            <p className="contact-intro">I’m always interested in thoughtful product conversations, mobile engineering challenges, and collaborative opportunities.</p>
            <address>
              <strong>Email:</strong>{" "}
              <a href={`mailto:${data.personal_data.email}`}>{data.personal_data.email}</a>
              <br />
              <br />
              <p>
                  <strong>Phone:</strong> <a href={`tel:${data.personal_data.phone}`}>{data.personal_data.phone}</a>
                </p>
              <p><strong>Location:</strong> {data.personal_data.location}</p>
            </address>
            </div>
          </Col>
          {/* <Col lg="7" className="d-flex align-items-center">
            <form onSubmit={handleSubmit} className="contact__form w-100">
              <Row>
                <Col lg="6" className="form-group">
                  <input
                    className="form-control"
                    id="name"
                    name="name"
                    placeholder="Name"
                    value={formData.name || ""}
                    type="text"
                    required
                    onChange={handleChange}
                  />
                </Col>
                <Col lg="6" className="form-group">
                  <input
                    className="form-control rounded-0"
                    id="email"
                    name="email"
                    placeholder="Email"
                    type="email"
                    value={formData.email || ""}
                    required
                    onChange={handleChange}
                  />
                </Col>
              </Row>
              <textarea
                className="form-control rounded-0"
                id="message"
                name="message"
                placeholder="Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
              <br />
              <Row>
                <Col lg="12" className="form-group">
                  <button className="btn ac_btn" type="submit">
                    {formData.loading ? "Sending..." : "Send"}
                  </button>
                </Col>
              </Row>
            </form>
          </Col> */}
        </Row>
      </Container>
    </HelmetProvider>
  );
};
