import React from "react";
import { Route, Routes } from "react-router-dom";
import withRouter from "../hooks/withRouter";
import { Home } from "../pages/home";
import { Portfolio } from "../pages/portfolio";
import { ContactUs } from "../pages/contact";
import { About } from "../pages/about";
import { CSSTransition, TransitionGroup } from "react-transition-group";
import { PoshanCalculator } from "../pages/poshan_app/index";
import { PrivacyPolicy } from "../pages/poshan_app/privacy_policy";

const AnimatedRoutes = withRouter(({ location }) => (
  <TransitionGroup>
    <CSSTransition
      key={location.key}
      timeout={{
        enter: 400,
        exit: 400,
      }}
      classNames="page"
      unmountOnExit
    >
      <Routes location={location}>
        {/* Main Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/contact" element={<ContactUs />} />
        
        {/* Poshan App Routes */}
        <Route path="/poshan" element={<PoshanCalculator />} />
        <Route path="/privacypolicy" element={<PrivacyPolicy />} />

        {/* Wildcard Fallback */}
        <Route path="*" element={<Home />} />
      </Routes>
    </CSSTransition>
  </TransitionGroup>
));

function AppRoutes() {
  return <AnimatedRoutes />;
}

export default AppRoutes;
