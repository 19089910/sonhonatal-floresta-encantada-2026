import { useRef } from "react";
import { ArrowLeft, ArrowRight, Heart, Sparkles, TreePine } from "lucide-react";
import { Button } from "@/components/ui/button";
import forest from "@/assets/floresta-encantada.png";
import story from "@/assets/floresta-animais.png";
import logo from "@/assets/sonho-de-natal-logo.png";

const chapters = ["O encantamento", "A esperança", "O encontro"];

export function ForestJourney() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  const goTo = (index: number) => {
    const container = section.current;
    const strip = track.current;
    if (!container || !strip) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (window.innerWidth <= 700 || reduced) {
      strip.scrollTo({ left: index * strip.clientWidth, behavior: reduced ? "instant" : "smooth" });
    } else {
      const stage = container.querySelector<HTMLElement>(".journey-stage");
      if (!stage) return;
      const top = window.scrollY + container.getBoundingClientRect().top;
      window.scrollTo({
        top: top + (index / 2) * (container.offsetHeight - stage.offsetHeight),
        behavior: "smooth",
      });
    }
  };

  const revealAt = (event: React.PointerEvent<HTMLElement>) => {
    if (
      event.pointerType === "touch" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--cursor-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--cursor-y", `${event.clientY - bounds.top}px`);
    event.currentTarget.dataset["revealing"] = "true";
  };

  return (
    <section
      ref={section}
      className="forest-journey"
      aria-label="Uma viagem pela Floresta Encantada"
    >
      <div className="journey-stage">
        <div
          ref={track}
          className="journey-track"
          onScroll={(event) => {
            const strip = event.currentTarget;
            const index = Math.round(strip.scrollLeft / strip.clientWidth);
            const container = section.current;
            if (!container) return;
            container.querySelectorAll<HTMLElement>("[data-journey-step]").forEach((step, i) => {
              step.dataset["active"] = String(i === index);
              if (i === index) step.setAttribute("aria-current", "step");
              else step.removeAttribute("aria-current");
            });
          }}
        >
          <article
            className="journey-panel cursor-scene"
            onPointerMove={revealAt}
            onPointerLeave={(event) => {
              event.currentTarget.dataset["revealing"] = "false";
            }}
          >
            <img
              className="journey-image scene-muted"
              src={story}
              alt="Uma floresta ilustrada com arara, tucano, preguiça e macaco"
              loading="lazy"
              width="1792"
              height="1008"
            />
            <img
              className="journey-image cursor-color"
              src={story}
              alt=""
              aria-hidden="true"
              loading="lazy"
              width="1792"
              height="1008"
            />
            <div className="journey-copy page-container">
              <span className="eyebrow text-gold">
                <TreePine className="inline size-4 mr-2" /> 01 / O encantamento
              </span>
              <h2>
                Há uma floresta
                <br />
                dentro de <em>um sonho.</em>
              </h2>
              <p>Onde cada encontro tem um pouco de magia.</p>
            </div>
          </article>
          <article className="journey-panel">
            <img
              className="journey-image"
              src={forest}
              alt="Um caminho iluminado atravessa a floresta encantada"
              loading="lazy"
              width="1792"
              height="1008"
            />
            <div className="journey-copy page-container">
              <span className="eyebrow text-gold">
                <Sparkles className="inline size-4 mr-2" /> 02 / A esperança
              </span>
              <h2>
                O Natal ilumina
                <br />
                <em>novos caminhos.</em>
              </h2>
              <p>Uma história de esperança para guardar no coração.</p>
            </div>
          </article>
          <article className="journey-panel journey-finale">
            <img
              className="journey-image"
              src={story}
              alt=""
              aria-hidden="true"
              loading="lazy"
              width="1792"
              height="1008"
            />
            <div className="journey-copy page-container">
              <span className="eyebrow text-gold">
                <Heart className="inline size-4 mr-2" /> 03 / O encontro
              </span>
              <img
                className="journey-logo"
                src={logo}
                alt="Um Sonho de Natal — Floresta Encantada"
                width="985"
                height="658"
                loading="lazy"
              />
              <h2>
                O melhor presente
                <br />é <em>estar junto.</em>
              </h2>
            </div>
          </article>
        </div>
        <div className="journey-nav page-container">
          <div className="journey-chapters">
            {chapters.map((chapter, index) => (
              <Button
                key={chapter}
                variant="ghost"
                className="chapter-button"
                data-journey-step
                data-index={index}
                data-active={index === 0 ? "true" : "false"}
                aria-label={`Ver capítulo ${index + 1}: ${chapter}`}
                onClick={() => goTo(index)}
              >
                <span>0{index + 1}</span>
                <span>{chapter}</span>
              </Button>
            ))}
          </div>
          <div className="journey-arrows">
            <Button
              variant="forest"
              size="icon"
              aria-label="Capítulo anterior"
              title="Capítulo anterior"
              onClick={() => {
                const active = section.current?.querySelector<HTMLElement>(
                  '[data-journey-step][data-active="true"]',
                );
                const index = Number(active?.dataset["index"] ?? 0);
                goTo(Math.max(0, index - 1));
              }}
            >
              <ArrowLeft />
            </Button>
            <Button
              variant="forest"
              size="icon"
              aria-label="Próximo capítulo"
              title="Próximo capítulo"
              onClick={() => {
                const active = section.current?.querySelector<HTMLElement>(
                  '[data-journey-step][data-active="true"]',
                );
                const index = Number(active?.dataset["index"] ?? 0);
                goTo(Math.min(2, index + 1));
              }}
            >
              <ArrowRight />
            </Button>
          </div>
        </div>
        <div className="journey-progress" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  );
}
