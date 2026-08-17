import React from "react";
import Headermain from "./Header";
import { Socialicons } from "./socialicons";
import AnimatedCursor from "../hooks/AnimatedCursor";

const Layout = ({ children }) => {
  const [cursorColor, setCursorColor] = React.useState("255, 255, 255");

  React.useEffect(() => {
    const updateColor = () => {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      setCursorColor(isLight ? "0, 0, 0" : "255, 255, 255");
    };

    updateColor();
    const observer = new MutationObserver(updateColor);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="cursor__dot">
        <AnimatedCursor
          innerSize={15}
          outerSize={15}
          color={cursorColor}
          outerAlpha={0.4}
          innerScale={0.7}
          outerScale={5}
        />
      </div>
      <Headermain />
      <main className="s_c">
        {children}
      </main>
      <Socialicons />
    </>
  );
};


export default Layout;
