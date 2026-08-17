import React, { useEffect, useState } from "react";
import "./style.css";
import { VscGrabber, VscClose } from "react-icons/vsc";
import { Link, useLocation } from "react-router-dom";
import Themetoggle from "../themetoggle";
import { useFetchData } from "../../service/data_service";

const Headermain = () => {
  const [isActive, setActive] = useState(false);
  const location = useLocation();

  const { data, loading, error } = useFetchData();

  useEffect(() => {
    document.body.classList.toggle("ovhidden", isActive);
    return () => document.body.classList.remove("ovhidden");
  }, [isActive]);

  const handleToggle = () => setActive((prev) => !prev);
  const closeMenu = () => setActive(false);

  if (error) {
    return <header className="fixed-top site__header"><div className="text-danger p-2">⚠ {error}</div></header>;
  }

  const personal = data?.personal_data || { name: "TEJAS" };
  const social = personal?.social_links;
  const isHome = location.pathname === "/";


  return (
    <>
      <header className={`fixed-top site__header ${isHome ? "site__header--home" : ""}`}>
        <div className="d-flex align-items-center justify-content-between">
          <Link className="navbar-brand nav_ac" to="/">
            {personal?.name}
          </Link>

          <div className="d-flex align-items-center">
            <Themetoggle />

            <button
              type="button"
              className="menu__button nav_ac"
              onClick={handleToggle}
              aria-label={isActive ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isActive}
            >
              {isActive ? <VscClose /> : <VscGrabber />}
            </button>
          </div>
        </div>

        <div className={`site__navigation ${isActive ? "menu__opend" : ""}`}>
          <div className="bg__menu h-100">
            <div className="menu__wrapper">
              <div className="menu__container p-3">
                <ul className="the_menu">
                  <li className="menu_item">
                    <Link onClick={closeMenu} to="/" className="my-3">
                      Home
                    </Link>
                  </li>

                  <li className="menu_item">
                    <Link
                      onClick={closeMenu}
                      to="/portfolio"
                      className="my-3"
                    >
                      Portfolio
                    </Link>
                  </li>

                  <li className="menu_item">
                    <Link
                      onClick={closeMenu}
                      to="/about"
                      className="my-3"
                    >
                      About
                    </Link>
                  </li>

                  <li className="menu_item">
                    <Link
                      onClick={closeMenu}
                      to="/contact"
                      className="my-3"
                    >
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="menu_footer d-flex flex-column flex-md-row justify-content-between align-items-md-center position-absolute w-100 p-3">

            <div className="d-flex gap-4">

              {social?.linkedin && (
                <a
                  href={social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              )}

              {social?.github && (
                <a
                  href={social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              )}

              {social?.instagram && (
                <a
                  href={social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
              )}

              {social?.resume && (
                <a
                  href={social.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Resume
                </a>
              )}

            </div>

            <p className="copyright m-0">
              © {new Date().getFullYear()} {personal?.name}
            </p>

          </div>
        </div>
      </header>

      <div className={`br-top ${isHome ? "home-frame" : ""}`}></div>
      <div className="br-bottom"></div>
      <div className="br-left"></div>
      <div className="br-right"></div>
    </>
  );
};

export default Headermain;
