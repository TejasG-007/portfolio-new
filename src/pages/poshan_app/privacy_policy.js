import React from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container } from "react-bootstrap";
import { FiShield, FiCheckCircle, FiLock } from "react-icons/fi";
import { useFetchData } from "../../service/data_service"; // Adjust import path if needed
import { Skeleton, SkeletonText } from "../../components/Skeleton";
import ErrorMessage from "../../components/ErrorMessage";

const PRIVACY_URL = process.env.PUBLIC_URL + "/privacy_policy.json";

export const PrivacyPolicy = () => {
  const { data, loading, error, retry } = useFetchData(PRIVACY_URL);

  if (loading) {
    return (
      <main className="product-page">
        <section className="hero page-container" style={{ minHeight: "auto", padding: "80px 0 20px" }}>
          <div className="hero-content">
            <Skeleton className="hero-badge" style={{ width: '120px' }} />
            <Skeleton className="skeleton-title" style={{ height: '3rem' }} />
            <SkeletonText lines={2} />
          </div>
        </section>
        <section className="section page-container">
          <Skeleton className="skeleton-rect" style={{ height: '500px', borderRadius: '16px' }} />
        </section>
      </main>
    );
  }

  if (error) return <ErrorMessage message={error} retry={retry} />;

  if (!data) {
    return (
      <Container className="text-center py-5">
        <h3>Privacy Policy is currently unavailable.</h3>
      </Container>
    );
  }

  // Helper function to replace dynamic placeholders like {app_name} inside descriptions
  const formatText = (text) => {
    if (!text) return "";
    return text
      .replace(/{app_name}/g, data.app_name)
      .replace(/{company_name}/g, data.company_name);
  };

  return (
    <HelmetProvider>
      <main className="product-page" style={{ paddingBottom: "100px" }}>
        <Helmet>
          <meta charSet="utf-8" />
          <title>{data.header?.title || "Privacy Policy"} | {data.app_name}</title>
          <meta name="description" content={`Privacy Policy for ${data.app_name}. Learn how we protect your data and maintain your privacy.`} />
          <meta property="og:title" content={`Privacy Policy | ${data.app_name}`} />
        </Helmet>
        {/* ================= HEADER ================= */}
      <section
        className="hero page-container"
        style={{ minHeight: "auto", padding: "clamp(40px, 10vh, 80px) 0 20px" }}
      >
        <div className="hero-content" style={{ maxWidth: "800px" }}>
          <span className="hero-badge">
            <FiShield /> &nbsp;{data.header?.badge}
          </span>

          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", marginBottom: "10px" }}>
            {data.header?.title}
          </h1>

          <p style={{ opacity: 0.8, fontSize: "0.95rem" }}>
            <strong>{data.app_name}</strong> by <strong>{data.company_name}</strong>
            <br />
            <span>Effective Date: {data.effective_date}</span> •{" "}
            <span>Last Updated: {data.last_updated}</span>
          </p>
        </div>
      </section>

      {/* ================= POLICY CONTENT ================= */}
      <section
        className="section page-container"
        style={{ maxWidth: "850px", margin: "0 auto" }}
      >
        {/* Core Guarantee Card */}
        {data.core_guarantee && (
          <div className="info-card mb-5">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "12px",
              }}
            >
              <FiLock style={{ fontSize: "1.5rem", color: "#10b981" }} />
              <h3 style={{ margin: 0 }}>
                {data.core_guarantee.title}
              </h3>
            </div>
            <p style={{ margin: 0, lineHeight: "1.6" }}>
              {formatText(data.core_guarantee.description)}
            </p>
          </div>
        )}

        {/* Dynamic Detailed Sections */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          {data.sections?.map((section) => (
            <article
              key={section.id}
              className="feature-card"
            >
              <h3
                style={{
                  marginTop: 0,
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <FiCheckCircle style={{ color: "#10b981" }} /> {section.title}
              </h3>
              <p
                style={{
                  lineHeight: "1.6",
                  margin: section.id === 6 ? "0 0 12px 0" : 0,
                }}
              >
                {formatText(section.description)}
              </p>

              {/* Render contact link specifically for Section 6 */}
              {section.id === 6 && data.contact_email && (
                <a
                  href={`mailto:${data.contact_email}`}
                  style={{
                    color: "#2563eb",
                    fontWeight: "600",
                    textDecoration: "underline",
                  }}
                >
                  {data.contact_email}
                </a>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="footer page-container" style={{ marginTop: "40px" }}>
        <div className="footer-content">
          <h3>{data.app_name}</h3>
          <p>
            © {new Date().getFullYear()} {data.company_name}.{" "}
            {data.footer?.copyright_text || "All rights reserved."}
          </p>
        </div>
      </footer>
    </main>
    </HelmetProvider>
  );
};