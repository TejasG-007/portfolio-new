import React from "react";
import "./style.css";

import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container } from "react-bootstrap";
import {
  FiExternalLink,
  FiActivity,
  FiShield,
  FiHeart,
  FiCheckCircle,
  FiMail,
  FiPhone,
} from "react-icons/fi";

import { useFetchData } from "../../service/data_service";
import { Skeleton, SkeletonText } from "../../components/Skeleton";
import ErrorMessage from "../../components/ErrorMessage";

const ImageWithSkeleton = ({ src, alt, className }) => {
  const [loaded, setLoaded] = React.useState(false);
  return (
    <div className={className} style={{ position: 'relative' }}>
      {!loaded && <Skeleton className="skeleton-rect" style={{ position: 'absolute', inset: 0, height: '100%', borderRadius: 'inherit' }} />}
      <img
        src={src}
        alt={alt}
        onLoad={() => setLoaded(true)}
        style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.3s' }}
      />
    </div>
  );
};


const URL = process.env.PUBLIC_URL + "/poshan_calculator.json";

// Map dynamic icon keys to React icons safely
const ICON_MAP = {
  FiActivity: <FiActivity className="feature-icon" />,
  FiHeart: <FiHeart className="feature-icon" />,
  FiShield: <FiShield className="feature-icon" />,
};

export const PoshanCalculator = () => {
  const { data, loading, error, retry } = useFetchData(URL);

  if (loading) {
    return (
      <main className="product-page">
        <section className="hero page-container">
          <div className="hero-content">
            <Skeleton className="hero-badge" style={{ width: '150px' }} />
            <Skeleton className="skeleton-title" style={{ height: '4rem', marginTop: '20px' }} />
            <SkeletonText lines={3} />
            <div className="hero-buttons">
              <Skeleton style={{ width: '160px', height: '56px', borderRadius: '16px' }} />
              <Skeleton style={{ width: '160px', height: '56px', borderRadius: '16px' }} />
            </div>
          </div>
          <div className="hero-image">
            <Skeleton className="skeleton-rect" style={{ height: '400px', borderRadius: '40px' }} />
          </div>
        </section>
        <section className="section page-container">
          <div className="features-grid">
            {[1, 2, 3].map(i => <Skeleton key={i} className="skeleton-rect" style={{ height: '250px', borderRadius: '24px' }} />)}
          </div>
        </section>
      </main>
    );
  }

  if (error) return <ErrorMessage message={error} retry={retry} />;

  if (!data) {
    return (
      <Container className="text-center py-5">
        <h3>Application details are currently unavailable.</h3>
      </Container>
    );
  }

  // --- Safe Data Extractors (Handles new JSON OR old JSON gracefully) ---
  const badgesText = Array.isArray(data.hero?.badges)
    ? data.hero.badges.join(" • ")
    : [data.category, data.status].filter(Boolean).join(" • ");

  const highlights = data.highlights?.cards || data.overview_section?.cards || [];
  const featureList = data.features?.items || data.modules || [];
  const screenshots = data.screenshots?.images || data.screenshots || [];
  const faqItems = data.faq?.items || data.faq || [];
  const statsList = data.hero?.stats || [
    { value: data.statistics?.downloads, label: "Downloads" },
    { value: "WHO", label: "Growth Standard" },
    { value: data.statistics?.platform, label: "Platform" },
    { value: data.statistics?.framework, label: "Framework" },
  ];

  return (
    <HelmetProvider>
      <main className="product-page">
        <Helmet>
          <meta charSet="utf-8" />
          <title>{data.hero?.title || data.name} | Child Growth Monitoring Tool</title>
          <meta name="description" content={data.hero?.subtitle || data.tagline || "Monitor child growth accurately using WHO standards with Poshan Calculator."} />
          <meta property="og:title" content={data.hero?.title || data.name} />
          <meta property="og:description" content={data.hero?.subtitle || data.tagline} />
          <meta property="og:type" content="product" />
          <meta name="twitter:title" content={data.hero?.title || data.name} />
          <meta name="twitter:description" content={data.hero?.subtitle || data.tagline} />
        </Helmet>
        {/* ================= HERO ================= */}
      <section className="hero page-container">
        <div className="hero-content">
          {badgesText && <span className="hero-badge">{badgesText}</span>}

          <h1>{data.hero?.title || data.name}</h1>
          <p>{data.hero?.subtitle || data.tagline}</p>

          <div className="hero-buttons">
            <a
              href={data.meta?.links?.playstore || data.playstore}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              <FiExternalLink /> &nbsp;{data.hero?.primary_cta || "Download"}
            </a>
            <a href="#features" className="btn-secondary">
              {data.hero?.secondary_cta || "Explore Features"}
            </a>
          </div>

          <div className="stats">
            {statsList.map((stat, idx) => (
              <div key={idx} className="stat-card">
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-image">
          <ImageWithSkeleton src={data.hero?.cover_image || data.cover_image} alt={data.name} />
        </div>
      </section>

      {/* ================= HIGHLIGHTS ================= */}
      {highlights.length > 0 && (
        <section className="section page-container">
          <div className="section-heading">
            <span className="section-badge">
              {data.highlights?.badge || "Highlights"}
            </span>
            <h2 className="section-title">
              {data.highlights?.title || "Built for Accuracy & Trust"}
            </h2>
          </div>

          <div className="info-grid">
            {highlights.map((card, idx) => (
              <div key={idx} className="info-card">
                {ICON_MAP[card.icon] || <FiActivity className="feature-icon" />}
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ================= FEATURES / MODULES ================= */}
{featureList.length > 0 && (
  <section className="section page-container" id="features">
    <div className="section-heading">
      <span className="section-badge">
        {data.features?.badge || "Features"}
      </span>
      <h2 className="section-title">
        {data.features?.title || "Everything You Need in One App"}
      </h2>
    </div>

    <div className="features-grid">
      {featureList.map((item, idx) => (
        <div 
          key={idx} 
          className="feature-card"
        >
          <div className="feature-icon">
            <FiCheckCircle />
          </div>
          <h3>
            {item.title}
          </h3>
          <p>
            {item.desc || item.description}
          </p>
        </div>
      ))}
    </div>
  </section>
)}

      {/* ================= SCREENSHOTS =================
      {screenshots.length > 0 && (
        <section className="section page-container">
          <div className="section-heading">
            <span className="section-badge">
              {data.screenshots?.badge || "App Preview"}
            </span>
            <h2 className="section-title">
              {data.screenshots?.title || "Clean, Fast, and Intuitive"}
            </h2>
          </div>

          <div className="screenshot-scroll">
            {screenshots.map((img, idx) => (
              <div key={idx} className="screenshot-card">
                <img
                  src={img}
                  alt={`${data.name || "App"} preview ${idx + 1}`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </section>
      )} */}

      {/* ================= FAQ ================= */}
      {faqItems.length > 0 && (
        <section className="section page-container" id="faq">
          <div className="section-heading">
            <span className="section-badge">
              {data.faq?.badge || "FAQ"}
            </span>
            <h2 className="section-title">
              {data.faq?.title || "Frequently Asked Questions"}
            </h2>
          </div>

          <div className="timeline">
  {faqItems.map((item, idx) => (
    <div 
      className="timeline-item" 
      key={idx}
    >
      <div className="timeline-dot" />
      <div className="w-100">
        <h3>
          {item.q || item.question}
        </h3>
        <p>
          {item.a || item.answer}
        </p>
      </div>
    </div>
  ))}
</div>
        </section>
      )}

      {/* ================= CALL TO ACTION & SUPPORT ================= */}
      <section className="section page-container">
        <div className="cta">
          <span className="hero-badge">{data.status || "Download"}</span>
          <h2>{data.cta?.title || "Ready to Monitor Child Growth?"}</h2>
          <p>{data.cta?.description || data.overview}</p>

          <div className="hero-buttons">
            <a
              href={data.meta?.links?.playstore || data.playstore}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              <FiExternalLink /> &nbsp;{data.hero?.primary_cta || "Download App"}
            </a>
          </div>

          <div
            style={{
              marginTop: "40px",
              borderTop: "1px solid rgba(255,255,255,0.1)",
              paddingTop: "30px",
            }}
          >
            <p style={{ marginBottom: "15px", fontWeight: "bold" }}>
              {data.cta?.support_title || "Need Support?"}
            </p>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "15px",
                flexWrap: "wrap",
              }}
            >
              {(data.meta?.contact?.email || data.support_email) && (
                <a
                  href={`mailto:${data.meta?.contact?.email || data.support_email}`}
                  className="btn-secondary"
                >
                  <FiMail /> &nbsp;{data.meta?.contact?.email || data.support_email}
                </a>
              )}
              {(data.meta?.contact?.phone || data.support_phone) && (
                <a
                  href={`tel:${(data.meta?.contact?.phone || data.support_phone).replace(/\s+/g, "")}`}
                  className="btn-secondary"
                >
                  <FiPhone /> &nbsp;{data.meta?.contact?.phone || data.support_phone}
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="footer page-container">
        <div className="footer-content">
          <h3>{data.meta?.name || data.name}</h3>
          <p>{data.meta?.tagline || data.tagline}</p>
          <p style={{ marginTop: "30px", opacity: 0.6 }}>
            © {new Date().getFullYear()} {data.meta?.developer || data.company}.{" "}
            {data.meta?.copyright || "All rights reserved."}
          </p>
        </div>
      </footer>
    </main>
    </HelmetProvider>
  );
};