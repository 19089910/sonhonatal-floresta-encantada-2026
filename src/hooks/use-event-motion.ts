import { useEffect, useRef } from "react";

const clamp = (value: number) => Math.max(0, Math.min(1, value));

/** All scroll effects share one frame; reduced motion restores the static page. */
export function useEventMotion() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cleanup = () => {};

    const configure = () => {
      cleanup();
      if (preference.matches) return;

      const reveals = Array.from(element.querySelectorAll<HTMLElement>("[data-scroll-reveal]"));
      const hero = element.querySelector<HTMLElement>(".event-hero");
      const journey = element.querySelector<HTMLElement>(".forest-journey");
      const stage = element.querySelector<HTMLElement>(".journey-stage");
      const track = element.querySelector<HTMLElement>(".journey-track");
      let frame = 0;

      const update = () => {
        frame = 0;
        const height = window.innerHeight;
        const heroProgress = hero ? clamp(-hero.getBoundingClientRect().top / hero.offsetHeight) : 0;
        element.style.setProperty("--page-progress", String(clamp(window.scrollY / Math.max(1, document.documentElement.scrollHeight - height))));
        element.style.setProperty("--forest-drift", `${heroProgress * 150}px`);
        element.style.setProperty("--logo-drift", `${heroProgress * -45}px`);
        element.style.setProperty("--logo-scale", String(1 - heroProgress * 0.12));

        for (const item of reveals) {
          const progress = clamp((height * 0.94 - item.getBoundingClientRect().top) / (height * 0.32));
          item.style.setProperty("--reveal-opacity", String(progress));
          item.style.setProperty("--reveal-y", `${(1 - progress) * 44}px`);
        }

        if (journey && stage && track && window.innerWidth > 700) {
          const progress = clamp(-journey.getBoundingClientRect().top / Math.max(1, journey.offsetHeight - stage.offsetHeight));
          journey.style.setProperty("--journey-progress", String(progress));
          track.style.setProperty("--journey-x", `${-progress * (track.scrollWidth - stage.clientWidth)}px`);
          const index = Math.round(progress * 2);
          journey.querySelectorAll<HTMLElement>("[data-journey-step]").forEach((step, i) => {
            step.dataset['active'] = String(i === index);
            if (i === index) step.setAttribute("aria-current", "step");
            else step.removeAttribute("aria-current");
          });
        }
      };
      const schedule = () => {
        if (!frame) frame = requestAnimationFrame(update);
      };
      element.classList.add("motion-ready");
      update();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      const observer = new ResizeObserver(schedule);
      observer.observe(element);
      cleanup = () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        observer.disconnect();
        element.classList.remove("motion-ready");
        element.style.removeProperty("--page-progress");
      };
    };

    configure();
    preference.addEventListener("change", configure);
    return () => {
      cleanup();
      preference.removeEventListener("change", configure);
    };
  }, []);

  return root;
}