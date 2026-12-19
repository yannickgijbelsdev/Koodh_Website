"use client";
import { useEffect, useRef } from "react";
import mountKoodhLogo from "./koodh-logo-mount";

/** The wordmark across the full width of the footer. It writes itself when you reach it. */
export default function BigLogo() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { if (ref.current && !ref.current.firstChild) mountKoodhLogo(ref.current, {}); }, []);
  return <div ref={ref} className="biglogo" aria-hidden="true" />;
}
