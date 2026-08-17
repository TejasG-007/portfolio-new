import React, { useEffect, useState } from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Typewriter from "typewriter-effect";
import { Link } from "react-router-dom";
import { FaAndroid, FaApple, FaArrowRight } from "react-icons/fa";
import { FiLayers } from "react-icons/fi";
import { useFetchData } from "../../service/data_service";
import profileImage from "../../assets/images/profiles.jpg";
import { Skeleton } from "../../components/Skeleton";

const ImageWithSkeleton = ({ src, alt, className, onLoad }) => {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={className} style={{ position: 'relative' }}>
      {!loaded && <Skeleton className="skeleton-rect" style={{ position: 'absolute', inset: 0, height: '100%' }} />}
      <img
        src={src}
        alt={alt}
        onLoad={() => {
          setLoaded(true);
          if (onLoad) onLoad();
        }}
        style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.3s' }}
      />
    </div>
  );
};


const DEFAULT_PERSONAL = {
  name: "Tejas Gathekar",
  designation: "Mobile Application Developer",
  title: "Kotlin Multiplatform • Android • iOS • Flutter",
  location: "Pune, Maharashtra, India",
  desc: ["Building reliable, intuitive mobile products for people around the world."],
};

const useCompactViewport = () => {
  const [isCompact, setCompact] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 767.98px)").matches : false
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767.98px)");
    const updateViewport = () => setCompact(mediaQuery.matches);
    mediaQuery.addEventListener("change", updateViewport);
    return () => mediaQuery.removeEventListener("change", updateViewport);
  }, []);

  return isCompact;
};

export const Home = () => {
  const { data, loading, error } = useFetchData();
  const [isPortraitReady, setPortraitReady] = useState(false);
  const isCompact = useCompactViewport();

  if (error) return <div className="text-danger p-5">⚠ {error}</div>;

  const personal = data?.personal_data || DEFAULT_PERSONAL;
  const roles = [personal.designation, personal.title].filter(Boolean);

  return (
    <HelmetProvider>
      <section id="home" className="home">
        <Helmet>
          <meta charSet="utf-8" />
          <title>{personal.name} | Mobile Application Developer</title>
          <meta name="description" content={personal.desc?.[0] || personal.title} />
          <meta property="og:title" content={`${personal.name} | Home`} />
          <meta property="og:description" content={personal.desc?.[0] || personal.title} />
          <meta name="twitter:title" content={`${personal.name} | Home`} />
          <meta name="twitter:description" content={personal.desc?.[0] || personal.title} />
        </Helmet>

        <div className="intro_sec">
          <div className="text">
            <div className="intro">
              <p className="eyebrow" aria-label="Availability">
                <span></span> Available for impactful mobile work
              </p>

              <h2 className="hero-name">
                {loading ? <Skeleton className="skeleton-title" style={{ width: '250px', margin: 0 }} /> : `Hi, I’m ${personal.name.split(" ")[0]}.`}
              </h2>


              <h1 className="hero-role">
                {isCompact ? personal.title : (
                  <Typewriter
                    options={{
                      strings: roles,
                      autoStart: true,
                      loop: true,
                      delay: 45,
                      deleteSpeed: 20,
                      pauseFor: 2000,
                    }}
                  />
                )}
              </h1>

              <p className="hero-description">{personal.desc?.[0]}</p>

              <div className="platform-row" aria-label="Mobile platforms and architecture">
                <span><FaAndroid /> Android</span>
                <span><FaApple /> iOS</span>
                <span><FiLayers /> KMP &amp; Flutter</span>
              </div>

              <div className="intro_btn-action">
                <Link to="/portfolio" className="hero-button hero-button-primary">
                  Explore selected work <FaArrowRight />
                </Link>
                <Link to="/contact" className="hero-button hero-button-secondary">
                  Let’s work together
                </Link>
              </div>

              <p className="hero-location">Based in {personal.location}</p>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="visual-orbit orbit-one"></div>
            <div className="visual-orbit orbit-two"></div>
            <div className="phone-shell">
              <div className={`phone-screen ${isPortraitReady ? "portrait-ready" : ""}`}>
                <ImageWithSkeleton
                  className="phone-portrait"
                  src={profileImage}
                  alt=""
                  onLoad={() => setPortraitReady(true)}
                />


                {loading && (
                  <div className="phone-loading-overlay">
                    <div className="loading-app-mark">TG</div>
                    <span className="loading-pulse"></span>
                    <small>SYNCING PORTFOLIO</small>
                  </div>
                )}

                <div className="screen-top">
                  <span>09:41</span>
                  <span>● ● ●</span>
                </div>

                <div className="screen-content">
                  <span className="screen-chip">BUILDING FOR PEOPLE</span>
                  <strong>Native feel.<br />Shared power.</strong>
                  <p>Kotlin Multiplatform<br />Android · iOS · Flutter</p>
                </div>

                <div className="screen-bottom">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>

            <div className="floating-card floating-card-top">
              <span className="card-dot"></span> Enterprise-ready
            </div>
            <div className="floating-card floating-card-bottom">
              <strong>5</strong>
              <span>years crafting<br />mobile products</span>
            </div>
          </div>
        </div>
      </section>
    </HelmetProvider>
  );
};
