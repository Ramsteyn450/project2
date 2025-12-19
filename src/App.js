
import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import "./App.css";

const App = () => {
  const cardRef = useRef();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.5,
        ease: "power4.out"
      });

      gsap.to("body", {
        background:
          "radial-gradient(circle at center, #3b82f6, #1e3a8a, #000000)",
        duration: 2,
        ease: "power2.inOut"
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="app">
      <div className="card animate-glow" ref={cardRef}>
        <h1>GSAP Premium Background</h1>
        <p>This card slides in and the background animates smoothly.</p>
      </div>
    </div>
  );
};

export default App;
