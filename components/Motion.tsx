"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * One loop for all motion on the site. It only writes CSS variables and classes; the look lives in CSS.
 *
 * data-p="pin"    tall section with a sticky child: --p runs 0 to 1 while it is pinned
 * data-p="view"   --p runs 0 to 1 while the element crosses the screen
 * data-p="out"    --p runs 0 to 1 while the element leaves at the top
 * data-in         gets the class "in" once it is on screen
 * data-tilt       --mx and --my follow the pointer, -1 to 1
 */
export default function Motion() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    let items: { el: HTMLElement; mode: string; v: number }[] = [];
    const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
    let tilts: HTMLElement[] = [];
    let raf = 0, last = scrollY;

    const seen = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
    }), { rootMargin: "0px 0px -14% 0px" });

    const frame = () => {
      raf = 0;
      let moving = false;
      const vh = innerHeight;
      for (const it of items) {
        const r = it.el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue;
        const goal = clamp(it.mode === "pin" ? -r.top / Math.max(1, r.height - vh) : it.mode === "out" ? -r.top / r.height : (vh - r.top) / (vh + r.height));
        it.v = it.v < 0 ? goal : it.v + (goal - it.v) * 0.16;
        if (Math.abs(goal - it.v) < 0.0006) it.v = goal; else moving = true;
        it.el.style.setProperty("--p", it.v.toFixed(4));
        it.el.dispatchEvent(new CustomEvent("progress", { detail: it.v }));
      }
      tilt.x += (tilt.tx - tilt.x) * 0.08;
      tilt.y += (tilt.ty - tilt.y) * 0.08;
      if (Math.abs(tilt.tx - tilt.x) + Math.abs(tilt.ty - tilt.y) > 0.002) moving = true;
      tilts.forEach((el) => { el.style.setProperty("--mx", tilt.x.toFixed(3)); el.style.setProperty("--my", tilt.y.toFixed(3)); });
      if (moving) ask();
    };
    const ask = () => { raf ||= requestAnimationFrame(frame); };
    const scan = () => {
      items = [...document.querySelectorAll<HTMLElement>("[data-p]")].map((el) => items.find((i) => i.el === el) ?? { el, mode: el.dataset.p!, v: -1 });
      tilts = [...document.querySelectorAll<HTMLElement>("[data-tilt]")];
      document.querySelectorAll("[data-in]:not(.in)").forEach((el) => seen.observe(el));
      ask();
    };
    const onScroll = () => {
      const y = scrollY;
      root.classList.toggle("scrolled", y > 40);
      if (Math.abs(y - last) > 6) { root.classList.toggle("down", y > last && y > 200); last = y; }
      ask();
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tilt.tx = (e.clientX / innerWidth) * 2 - 1;
      tilt.ty = (e.clientY / innerHeight) * 2 - 1;
      ask();
    };
    root.classList.remove("down");
    scan();
    const dom = new MutationObserver(scan);
    dom.observe(document.body, { childList: true, subtree: true });
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", ask);
    addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      cancelAnimationFrame(raf); seen.disconnect(); dom.disconnect();
      removeEventListener("scroll", onScroll); removeEventListener("resize", ask); removeEventListener("pointermove", onPointer);
    };
  }, [path]);
  return null;
}
