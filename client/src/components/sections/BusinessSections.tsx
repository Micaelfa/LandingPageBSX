/** Corporate editorial dark: institutional, proof, content, contact, and footer sections retained as focused modules. */
import { FormEvent, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, Compass, MessageCircle } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  articles,
  buildWhatsappLink,
  clientLogos,
  whatsappLink,
} from "@/lib/siteData";
import { trackEvent } from "@/lib/tracking";
import { DUR, EASE } from "@/lib/motion";
import { AssetImage } from "@/components/media/AssetImage";
import { WhatsAppButton } from "@/components/brand/WhatsAppButton";

gsap.registerPlugin(ScrollTrigger);

const storySignature = ["Marketing", "Operação", "Crescimento"];

export function StorySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const ctx = gsap.context(self => {
      const photo = self.selector!(".story-portrait-wrap")[0];
      const lines = self.selector!("[data-story-line]") as HTMLElement[];
      const fadeUps = self.selector!("[data-story-fade]") as HTMLElement[];

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root, start: "top 72%", once: true },
        });
        tl.from(photo, {
          scale: 0.97,
          opacity: 0,
          duration: DUR.cinematic,
          ease: EASE.out,
        })
          .from(
            lines,
            { yPercent: 110, duration: DUR.slow, ease: EASE.out, stagger: 0.08 },
            "-=0.75"
          )
          .from(
            fadeUps,
            { y: 14, opacity: 0, duration: DUR.normal, ease: EASE.out, stagger: 0.07 },
            "-=0.35"
          );

        // Deriva de scroll muito discreta — nunca ligada ao ponteiro.
        gsap.fromTo(
          photo,
          { y: -9 },
          {
            y: 9,
            ease: EASE.linear,
            scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="historia"
      className="story-section"
      aria-labelledby="story-title"
      ref={sectionRef}
    >
      <div className="content-container">
        <p className="eyebrow story-eyebrow" data-story-fade>
          NOSSA HISTÓRIA
        </p>
        <div className="story-grid">
          <div className="story-portrait-wrap">
            <AssetImage
              src="/assets/founders/diretores-bsx.png"
              alt="Diretores da BSX Marketing em encontro institucional"
              className="story-portrait"
              loading="lazy"
            />
          </div>
          <div className="story-signature" aria-hidden="true" data-story-fade>
            {storySignature.map((word, index) => (
              <span key={word}>
                {word}
                {index < storySignature.length - 1 && <b>+</b>}
              </span>
            ))}
          </div>
          <h2 id="story-title" className="story-heading">
            <span className="story-title-line">
              <span data-story-line>Quem está por trás</span>
            </span>
            <span className="story-title-line">
              <span data-story-line>da BSX.</span>
            </span>
          </h2>
          <p className="story-sub" data-story-fade>
            Estratégia construída por quem conhece marketing e operação por
            dentro — não de template.
          </p>
          <div className="story-body">
            <p data-story-fade>
              A BSX reúne experiência prática em negócios de saúde com visão
              estratégica de marketing, gestão e crescimento empresarial.
            </p>
            <p data-story-fade>
              É a combinação de repertórios complementares que permite
              transformar intenção em plano, plano em execução e execução em
              uma operação mais consistente.
            </p>
          </div>
          <a
            className="story-button"
            href="#contato"
            data-story-fade
            onClick={() => trackEvent("story_cta", { origin: "story" })}
          >
            Conheça a visão da BSX <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

function ClientsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const ctx = gsap.context(self => {
      const logos = self.selector!("[data-logo-item]") as HTMLElement[];
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(logos, {
          opacity: 0,
          y: 10,
          duration: DUR.normal,
          ease: EASE.out,
          stagger: 0.05,
          scrollTrigger: { trigger: root, start: "top 78%", once: true },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="clientes"
      className="clients-section"
      aria-labelledby="clients-title"
      ref={sectionRef}
    >
      <div className="content-container">
        <div className="clients-heading" data-reveal>
          <p className="eyebrow">EMPRESAS QUE CONFIAM</p>
          <h2 id="clients-title">Estratégia aplicada em operações reais.</h2>
          <p>
            Empresas que confiam à BSX seus desafios de comunicação, aquisição
            e crescimento.
          </p>
        </div>
        <div className="logo-row">
          {clientLogos.map(([name, src]) => (
            <div className="logo-item" key={name} data-logo-item>
              <AssetImage src={src} alt={`Logo ${name}`} loading="lazy" />
            </div>
          ))}
        </div>
        <div className="clients-cta" data-reveal>
          <p>Quer entender como essa estrutura pode funcionar na sua empresa?</p>
          <WhatsAppButton
            compact
            placement="clients_cta"
            event="clients_cta"
            label="Conversar com a BSX"
            withArrow
          />
        </div>
      </div>
    </section>
  );
}

export function TrustAndContentSections() {
  return (
    <>
      <ClientsSection />
      <section
        id="conteudo"
        className="content-section"
        aria-labelledby="content-title"
      >
        <div className="content-container">
          <div className="content-header" data-reveal>
            <div>
              <p className="eyebrow">CONTEÚDO ESTRATÉGICO</p>
              <h2 id="content-title">
                Conteúdo para decisões de marketing mais inteligentes.
              </h2>
            </div>
            <a
              href="https://bsxmarketing.com.br/blog/"
              className="text-link"
              target="_blank"
              rel="noreferrer"
              onClick={() => trackEvent("blog_view_all", { origin: "content" })}
            >
              Ver todos os artigos <ArrowRight size={18} />
            </a>
          </div>
          <div className="article-grid">
            {articles.map(article => (
              <article className="article-card" data-reveal key={article.title}>
                <a
                  href={article.href}
                  target="_blank"
                  rel="noreferrer"
                  className="article-image"
                  onClick={() =>
                    trackEvent("article_open", { category: article.category })
                  }
                >
                  <AssetImage src={article.image} alt="" loading="lazy" />
                </a>
                <div className="article-body">
                  <p className="article-category">{article.category}</p>
                  <h3>
                    <a
                      href={article.href}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() =>
                        trackEvent("article_open", {
                          category: article.category,
                        })
                      }
                    >
                      {article.title}
                    </a>
                  </h3>
                  <div className="article-footer">
                    <span>{article.readTime}</span>
                    <a
                      href={article.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Ler ${article.title}`}
                      onClick={() =>
                        trackEvent("article_open", {
                          category: article.category,
                        })
                      }
                    >
                      <ArrowRight size={19} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function ContactSection() {
  const [formSent, setFormSent] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: "",
    phone: "",
    company: "",
    goal: "",
  });
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Quebras de linha reais: a codificação acontece uma única vez em buildWhatsappLink.
    const message = `Olá, sou ${contactForm.name}.

Empresa: ${contactForm.company || "Não informado"}
WhatsApp: ${contactForm.phone}
Objetivo: ${contactForm.goal || "Quero entender como a BSX pode ajudar."}`;
    trackEvent("contact_form_submit", { origin: "landing_page" });
    setFormSent(true);
    window.open(buildWhatsappLink(message), "_blank", "noopener,noreferrer");
  };
  return (
    <section
      id="contato"
      className="contact-section"
      aria-labelledby="contact-title"
    >
      <div className="content-container contact-grid">
        <div className="contact-copy" data-reveal>
          <p className="eyebrow">VAMOS CONVERSAR</p>
          <h2 id="contact-title">
            Seu próximo ciclo de crescimento começa com uma decisão.
          </h2>
          <p>
            Compartilhe o momento do seu negócio. Nós avaliamos seus objetivos e
            iniciamos uma conversa prática sobre o caminho mais inteligente para
            crescer.
          </p>
          <div className="contact-direct">
            <span className="direct-icon">
              <MessageCircle size={18} />
            </span>
            <div>
              <small>WHATSAPP</small>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", { placement: "contact_direct" })
                }
              >
                (11) 94342-4395
              </a>
            </div>
          </div>
        </div>
        <form className="contact-form" data-reveal onSubmit={submit}>
          <label>
            Nome{" "}
            <input
              required
              name="name"
              value={contactForm.name}
              onChange={event =>
                setContactForm({ ...contactForm, name: event.target.value })
              }
              placeholder="Seu nome completo"
            />
          </label>
          <label>
            WhatsApp{" "}
            <input
              required
              name="phone"
              value={contactForm.phone}
              onChange={event =>
                setContactForm({ ...contactForm, phone: event.target.value })
              }
              placeholder="(00) 00000-0000"
            />
          </label>
          <label>
            Empresa{" "}
            <input
              name="company"
              value={contactForm.company}
              onChange={event =>
                setContactForm({ ...contactForm, company: event.target.value })
              }
              placeholder="Nome da sua empresa"
            />
          </label>
          <label>
            Objetivo{" "}
            <textarea
              name="goal"
              value={contactForm.goal}
              onChange={event =>
                setContactForm({ ...contactForm, goal: event.target.value })
              }
              placeholder="Conte um pouco sobre seu negócio e seus objetivos..."
            />
          </label>
          <button type="submit" className="form-submit">
            Quero conversar sobre crescimento <ArrowRight size={18} />
          </button>
          {formSent && (
            <p className="form-feedback" role="status">
              Abrimos o WhatsApp com suas informações para continuar a conversa.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="content-container">
        <a href="#home" className="footer-logo" aria-label="BSX Marketing — Início">
          <AssetImage
            src="/assets/brand/bsx-logo.webp"
            alt="BSX Marketing"
            className="footer-logo-img"
          />
        </a>
        <p>Marketing, operação e crescimento com direção.</p>
        <a href="#home" aria-label="Voltar ao início">
          <Compass size={18} />
        </a>
      </div>
    </footer>
  );
}
