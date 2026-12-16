"use client";

import { useEffect, useState } from "react";

export default function ScrollCue() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const check = () => setShow(window.scrollY < 80);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

    return (
    <a
      className={`cue ${show ? "" : "hide"}`}
      href="#about"
      aria-label="Scroll to About me"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 9l6 6 6-6" />
      </svg>
    </a>
  );
}