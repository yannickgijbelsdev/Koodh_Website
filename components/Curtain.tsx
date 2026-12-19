"use client";
import { useEffect, useState } from "react";

let first = true;
/** Blue sheets slide away when you move to another page. Not on the first load, so nobody waits for it. */
export default function Curtain() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (first) { first = false; return; }
    setShow(true);
    const t = setTimeout(() => setShow(false), 900);
    return () => clearTimeout(t);
  }, []);
  return show ? <div className="curtain" aria-hidden="true"><i /><i /></div> : null;
}
