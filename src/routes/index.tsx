import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  CarFront,
  Check,
  Clock3,
  Heart,
  MapPin,
  MessageCircle,
  Sparkles,
  TreePine,
  Image,
  Ticket,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import logo from "@/assets/sonho-de-natal-logo.png";
import forest from "@/assets/floresta-encantada.png";
import poster from "@/assets/sonho-de-natal-cartaz.png";
import { ForestJourney } from "@/components/forest-journey";
import { useEventMotion } from "@/hooks/use-event-motion";
import { event } from "@/lib/event";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Um Sonho de Natal — Floresta Encantada | Entrada grátis" },
      {
        name: "description",
        content:
          "De 18 a 27 de dezembro, exceto dia 24. Viva Um Sonho de Natal na Nova Igreja Batista Grande Circular. Confira sessões e localização. Entrada e estacionamento grátis.",
      },
      { property: "og:title", content: "Um Sonho de Natal — Floresta Encantada" },
      {
        property: "og:description",
        content:
          "O Natal ganha vida na floresta. De 18 a 27 de dezembro, com entrada e estacionamento gratuitos. Confira os horários.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const motionRoot = useEventMotion();
  return (
    <main ref={motionRoot}>
      <div className="page-scroll-progress" aria-hidden="true" />
      <section className="event-hero" aria-labelledby="event-title">
        <img
          className="forest-background"
          src={forest}
          alt=""
          aria-hidden="true"
          width="1792"
          height="1008"
          fetchPriority="high"
        />
        <header className="event-header">
          <div className="page-container flex min-h-20 items-center justify-between gap-4">
            <a href="#" className="flex items-center gap-3" aria-label="Início — Um Sonho de Natal">
              <TreePine className="size-7 text-gold" strokeWidth={1.5} />
              <span className="church-name text-sm">
                NOVA IGREJA BATISTA
                <span className="block text-[10px] font-medium tracking-[2px] opacity-75">
                  GRANDE CIRCULAR
                </span>
              </span>
            </a>
            <nav className="flex items-center gap-8" aria-label="Navegação do evento">
              <a
                href="#sessoes"
                className="hidden text-sm opacity-85 transition-opacity hover:opacity-100 md:block"
              >
                Horários das sessões
              </a>
              <a
                href="#localizacao"
                className="hidden text-sm opacity-85 transition-opacity hover:opacity-100 md:block"
              >
                Como chegar
              </a>
              <Button asChild variant="forest" className="h-10 px-4">
                <a href={event.whatsapp} target="_blank" rel="noreferrer">
                  <MessageCircle /> <span className="hidden sm:inline">Fale com a gente</span>
                  <span className="sm:hidden">Contato</span>
                </a>
              </Button>
            </nav>
          </div>
        </header>
        <div className="hero-content">
          <div className="hero-presenter">
            <span /> A NOVA IGREJA BATISTA GRANDE CIRCULAR APRESENTA <span />
          </div>
          <div className="hero-date-art" aria-label="18 a 27 de dezembro">
            <span>DEZEMBRO</span>
            <strong>
              18<span>a</span>27
            </strong>
            <small>EXCETO DIA 24</small>
          </div>
          <div className="free-seal">
            <Star className="size-4" />
            <span>ENTRADA</span>
            <strong>GRÁTIS</strong>
            <span>PARA TODA A FAMÍLIA</span>
          </div>
          <h1 id="event-title" className="sr-only">
            Um Sonho de Natal — Floresta Encantada
          </h1>
          <img
            className="hero-logo"
            src={logo}
            alt="Um Sonho de Natal — Floresta Encantada"
            width="985"
            height="658"
            fetchPriority="high"
          />
          <h2 className="hero-tagline">
            Onde a floresta encontra <em>a magia do Natal.</em>
          </h2>
          <p className="hero-copy">
            Uma floresta encantada. Uma história de esperança.
            <br className="hidden sm:block" /> Um momento especial para viver com toda a família.
          </p>
          <div className="hero-actions">
            <Button variant="event" asChild>
              <a href="#sessoes">
                Confira as sessões <ArrowDown />
              </a>
            </Button>
            <Button variant="forest" asChild>
              <a href={event.maps} target="_blank" rel="noreferrer">
                <MapPin /> Como chegar
              </a>
            </Button>
          </div>
          <div className="hero-free">
            <Check className="size-4 text-gold" /> Entrada e estacionamento gratuitos
          </div>
          <a className="discover-link" href="#encantamento">
            Entre nessa história <ArrowDown className="size-3" />
          </a>
        </div>
      </section>

      <section className="quick-facts" aria-label="Informações do evento">
        <div className="page-container fact-grid">
          <div className="fact-item">
            <CalendarDays />
            <div>
              <strong>18 a 27 de dezembro</strong>
              <p>Todos os dias, exceto 24/12</p>
            </div>
          </div>
          <div className="fact-item">
            <Heart />
            <div>
              <strong>Um Natal para toda a família</strong>
              <p>Traga quem faz parte da sua história</p>
            </div>
          </div>
          <div className="fact-item">
            <CarFront />
            <div>
              <strong>É grátis. De verdade.</strong>
              <p>Entrada e estacionamento gratuitos</p>
            </div>
          </div>
        </div>
      </section>

      <section id="encantamento" className="story-intro section-space">
        <div className="page-container story-intro-grid">
          <div data-scroll-reveal>
            <span className="eyebrow">
              <Sparkles className="inline size-4 mr-2" /> Um convite ao encantamento
            </span>
            <h2 className="section-title">
              Neste Natal,
              <br />o extraordinário
              <br />
              está <em>mais perto.</em>
            </h2>
            <p className="section-copy mt-6 max-w-md">
              Deixe a correria lá fora. Entre em uma floresta onde o Natal se transforma em uma
              história de esperança, encontros e momentos para guardar no coração.
            </p>
            <p className="section-copy mt-3 max-w-md">
              Um Sonho de Natal — Floresta Encantada é um convite para viver essa época com quem
              você ama.
            </p>
            <div className="story-signature">
              <Heart className="size-5" />
              <span>
                Uma história. Muitos sorrisos.
                <br />
                <strong>Uma lembrança para toda a família.</strong>
              </span>
            </div>
          </div>
          <div className="poster-composition" data-scroll-reveal>
            <span className="poster-caption">UM CONVITE ESPECIAL PARA VOCÊ</span>
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  variant="ghost"
                  className="poster-button"
                  aria-label="Ver cartaz oficial ampliado"
                >
                  <img
                    src={poster}
                    alt="Cartaz oficial de Um Sonho de Natal, de 18 a 27 de dezembro"
                    loading="lazy"
                    width="768"
                    height="960"
                  />
                </Button>
              </DialogTrigger>
              <DialogContent className="poster-dialog">
                <DialogTitle className="sr-only">Cartaz oficial — Um Sonho de Natal</DialogTitle>
                <DialogDescription className="sr-only">
                  Datas, horários e informações do evento.
                </DialogDescription>
                <img src={poster} alt="Cartaz oficial de Um Sonho de Natal — Floresta Encantada" />
              </DialogContent>
            </Dialog>
            <span className="poster-bottom">
              <Image className="size-3.5" /> Ver cartaz oficial{" "}
              <ArrowUpRight className="size-3.5" />
            </span>
          </div>
        </div>
      </section>

      <ForestJourney />

      <section id="sessoes" className="section-space">
        <div className="page-container">
          <div className="schedule-heading" data-scroll-reveal>
            <div>
              <span className="eyebrow text-muted-foreground">Seu encontro com a magia</span>
              <h2 className="section-title">
                Escolha o dia.
                <br />
                <em>Viva o sonho.</em>
              </h2>
            </div>
            <div className="calendar-art">
              <span>DEZEMBRO</span>
              <strong>
                {event.startDay}
                <span>—</span>
                {event.endDay}
              </strong>
              <small>EXCETO DIA {event.excludedDays[0]}</small>
            </div>
          </div>
          <div className="session-tickets">
            <article className="session-ticket">
              <div className="ticket-main">
                <span className="ticket-label">
                  <CalendarDays className="size-4" /> FIM DE SEMANA
                </span>
                <h3>Sábados e domingos</h3>
                <div className="ticket-hours">
                  {event.weekendSessions[0]}h <span>&</span> {event.weekendSessions[1]}h
                </div>
                <p>Duas sessões para você escolher.</p>
              </div>
              <div className="ticket-stub">
                <Ticket className="size-6" />
                <span>ENTRADA</span>
                <strong>GRÁTIS</strong>
                <div className="ticket-barcode" />
              </div>
            </article>
            <article className="session-ticket">
              <div className="ticket-main">
                <span className="ticket-label">
                  <Clock3 className="size-4" /> DURANTE A SEMANA
                </span>
                <h3>Segunda a sexta</h3>
                <div className="ticket-hours">{event.weekdaySessions[0]}h</div>
                <p>Uma noite para guardar na memória.</p>
              </div>
              <div className="ticket-stub">
                <Ticket className="size-6" />
                <span>ENTRADA</span>
                <strong>GRÁTIS</strong>
                <div className="ticket-barcode" />
              </div>
            </article>
          </div>
          <div className="schedule-foot">
            <p>
              <Clock3 className="size-4" /> Não haverá sessão no dia {event.excludedDays[0]} de
              dezembro.
            </p>
            <span>
              <Check className="size-4" /> Entrada e estacionamento gratuitos
            </span>
          </div>
        </div>
      </section>

      <section className="invitation">
        <div className="page-container invitation-inner">
          <Sparkles className="invitation-symbol" strokeWidth={1.2} />
          <div>
            <h2 className="font-display text-2xl font-medium">
              As melhores lembranças são vividas juntos.
            </h2>
            <p className="section-copy mt-2">
              Convide a família e os amigos. Seu lugar nessa história está aqui.
            </p>
          </div>
          <Button variant="outline" asChild className="h-11 border-border bg-transparent">
            <a href={event.whatsapp} target="_blank" rel="noreferrer">
              <MessageCircle /> Tire suas dúvidas
            </a>
          </Button>
        </div>
      </section>

      <section id="localizacao" className="location section-space">
        <div className="page-container location-inner" data-scroll-reveal>
          <div>
            <span className="eyebrow text-gold">Nos encontramos aqui</span>
            <h2 className="section-title">
              O caminho para
              <br />
              um Natal especial.
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-7 opacity-75">
              Esperamos você e sua família na Nova Igreja Batista Grande Circular.
            </p>
          </div>
          <div className="location-details">
            <MapPin className="mb-4 size-7 text-gold" strokeWidth={1.5} />
            <h3 className="text-xl font-medium">Nova Igreja Batista Grande Circular</h3>
            <p className="mt-2">
              {event.address}
              <br />
              Manaus · Amazonas
            </p>
            <Button variant="event" asChild className="mt-6 h-11 px-6">
              <a href={event.maps} target="_blank" rel="noreferrer">
                Abrir no Google Maps <ArrowUpRight />
              </a>
            </Button>
            <p className="mt-5 flex items-center gap-2">
              <CarFront className="size-4" /> Estacionamento gratuito no local
            </p>
          </div>
        </div>
        <div className="page-container location-map">
          <iframe
            title="Localização da Nova Igreja Batista Grande Circular"
            src="https://maps.google.com/maps?q=Nova%20Igreja%20Batista%20Grande%20Circular%20Av.%20Autaz%20Mirim%207761%20Manaus&t=&z=15&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a href={event.maps} target="_blank" rel="noreferrer" className="map-caption">
            <MapPin className="size-4" /> Av. Autaz Mirim, 7761 <ArrowUpRight className="size-4" />
          </a>
        </div>
      </section>
      <footer className="event-footer">
        <div className="page-container footer-inner">
          <span className="font-display text-sm font-medium">
            Um Sonho de Natal <span className="font-sans opacity-60">· Floresta Encantada</span>
          </span>
          <a
            href={event.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 opacity-75"
          >
            <MessageCircle className="size-3.5" /> Informações: {event.phone}
          </a>
          <a
            href="https://www.nibgrandecircular.com.br"
            target="_blank"
            rel="noreferrer"
            className="opacity-60 hover:opacity-100"
          >
            Uma realização da NIB Grande Circular <ArrowUpRight className="inline size-3" />
          </a>
        </div>
      </footer>
    </main>
  );
}
