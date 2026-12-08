"use client";

import { useEffect } from "react";

// Sets data-on-light on the navbar whenever what's under it is NOT a dark area (sections marked
// data-nav-dark, e.g. the homepage hero photo). The navbar uses it to fade in a gold outline, so the
// white pill/bar stays visible over white sections. Checked on scroll and resize, once per frame.
export function NavbarSurface({ navId, probeId }: { navId: string; probeId: string }) {
  useEffect(() => {
    const nav = document.getElementById(navId);
    const probe = document.getElementById(probeId);
    if (!nav || !probe) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const r = probe.getBoundingClientRect();
      const under = document
        .elementsFromPoint(r.left + r.width / 2, r.top + r.height / 2)
        .find((el) => !nav.contains(el));
      nav.toggleAttribute("data-on-light", !under?.closest("[data-nav-dark]"));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [navId, probeId]);

  return null;
}
