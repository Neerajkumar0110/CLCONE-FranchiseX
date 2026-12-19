import { useEffect, useRef, useState } from "react";

// Shared motion helpers for the animated inner pages (About, Services).

export const reduceMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Adds .is-in to every [data-reveal] element once it scrolls into view.
export function useReveal(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const items = root.querySelectorAll("[data-reveal]");
    if (reduceMotion() || typeof IntersectionObserver === "undefined") {
      items.forEach((el) => el.classList.add("is-in"));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach((el) => io.observe(el));
    // cards added later (e.g. after a search filter) get revealed too
    const mo =
      typeof MutationObserver === "undefined"
        ? null
        : new MutationObserver(() => {
            root
              .querySelectorAll("[data-reveal]:not(.is-in)")
              .forEach((el) => io.observe(el));
          });
    mo?.observe(root, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo?.disconnect();
    };
  }, [rootRef]);
}

// "3500+" → counts 0 → 3500 once visible and keeps the "+" / "K+" suffix.
export function CountUp({ value }) {
  const ref = useRef(null);
  const match = String(value).match(/^([\d,.]+)(.*)$/);
  const target = match ? Number(match[1].replace(/,/g, "")) : 0;
  const suffix = match ? match[2] : "";
  const [n, setN] = useState(() => (reduceMotion() || !match ? target : 0));

  useEffect(() => {
    if (!match || reduceMotion()) return undefined;
    const el = ref.current;
    let raf = 0;
    const run = () => {
      const start = performance.now();
      const dur = 1600;
      const tick = (now) => {
        const p = Math.min(1, (now - start) / dur);
        setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    if (typeof IntersectionObserver === "undefined") {
      run();
      return () => cancelAnimationFrame(raf);
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          run();
          io.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  if (!match) return <strong ref={ref}>{value}</strong>;
  return (
    <strong ref={ref}>
      {n.toLocaleString("en-IN")}
      {suffix}
    </strong>
  );
}

// Cursor spotlight on cards (+ gentle 3D tilt where data-tilt is set).
export function onSpot(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = e.clientX - r.left;
  const y = e.clientY - r.top;
  el.style.setProperty("--mx", `${x}px`);
  el.style.setProperty("--my", `${y}px`);
  if (el.dataset.tilt !== undefined && !reduceMotion()) {
    el.style.setProperty("--rx", `${(y / r.height - 0.5) * -8}deg`);
    el.style.setProperty("--ry", `${(x / r.width - 0.5) * 8}deg`);
  }
}
export function offSpot(e) {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
}

// The "How we work" line fills up as that section scrolls past.
export function useScrollProgress(ref) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (reduceMotion()) {
      setP(1);
      return undefined;
    }
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        const v = (vh * 0.85 - r.top) / (r.height + vh * 0.35);
        setP(Math.max(0, Math.min(1, v)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref]);
  return p;
}
