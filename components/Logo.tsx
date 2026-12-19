"use client";
import { useEffect, useRef } from "react";
import mountKoodhLogo from "./koodh-logo-mount";

/** The Koodh wordmark writes itself once per visit, then stays still. */
export default function Logo() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!ref.current || ref.current.firstChild) return;
    let seen = false;
    try {
      seen = sessionStorage.getItem("logo") === "1";
      sessionStorage.setItem("logo", "1");
    } catch {}
    // On later page loads in the same visit the finished logo is there at once
    mountKoodhLogo(ref.current, { autoplay: true, speed: seen ? 1000 : 1 });
  }, []);
  return <span ref={ref} className="logo" aria-hidden="true" />;
}
