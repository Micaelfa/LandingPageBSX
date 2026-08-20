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

function ContentSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [featured, ...secondary] = articles;

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const ctx = gsap.context(self => {
      const lines = self.selector!("[data-blog-line]") as HTMLElement[];
      const featuredMedia = self.selector!(".blog-featured-media")[0];
      const items = self.selector!("[data-blog-item]") as HTMLElement[];

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root, start: "top 75%", once: true },
        });
        tl.from(lines, {
          yPercent: 110,
          duration: DUR.slow,
          ease: EASE.out,
          stagger: 0.06,
        })
          .from(
            featuredMedia,
            { opacity: 0, scale: 0.98, duration: DUR.slow, ease: EASE.out },
            "-=0.5"
          )
          .from(
            items,
            { opacity: 0, y: 14, duration: DUR.normal, ease: EASE.out, stagger: 0.08 },
            "-=0.4"
          );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="conteudo"
      className="content-section"
      aria-labelledby="content-title"
      ref={sectionRef}
    >
      <div className="content-container">
        <div className="content-header">
          <div>
            <p className="eyebrow">CONTEÚDO ESTRATÉGICO</p>
            <h2 id="content-title" className="content-title">
              <span className="content-title-line">
                <span data-blog-line>Ideias para tomar</span>
              </span>
              <span className="content-title-line">
                <span data-blog-line>decisões melhores.</span>
              </span>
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

        <div className="blog-featured" data-blog-item>
          <a
            href={featured.href}
            target="_blank"
            rel="noreferrer"
            className="blog-featured-media"
            onClick={() =>
              trackEvent("article_open", {
                category: featured.category,
                position: "featured",
              })
            }
          >
            <AssetImage src={featured.image} alt="" loading="lazy" />
          </a>
          <div className="blog-featured-copy">
            <span className="blog-index" aria-hidden="true">
              01
            </span>
            <p className="article-category">{featured.category}</p>
            <h3>
              <a
                href={featured.href}
                target="_blank"
                rel="noreferrer"
                onClick={() =>
                  trackEvent("article_open", {
                    category: featured.category,
                    position: "featured",
                  })
                }
              >
                {featured.title}
              </a>
            </h3>
            <div className="article-footer">
              <span>{featured.readTime}</span>
              <a
                href={featured.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Ler ${featured.title}`}
                onClick={() =>
                  trackEvent("article_open", {
                    category: featured.category,
                    position: "featured",
                  })
                }
              >
                <ArrowRight size={19} />
              </a>
            </div>
          </div>
        </div>

        <div className="blog-secondary">
          {secondary.map((article, index) => (
            <a
              className="blog-secondary-item"
              href={article.href}
              target="_blank"
              rel="noreferrer"
              key={article.title}
              data-blog-item
              onClick={() =>
                trackEvent("article_open", {
                  category: article.category,
                  position: "secondary",
                })
              }
            >
              <span className="blog-index" aria-hidden="true">
                0{index + 2}
              </span>
              <div className="blog-secondary-media">
                <AssetImage src={article.image} alt="" loading="lazy" />
              </div>
              <div className="blog-secondary-copy">
                <p className="article-category">{article.category}</p>
                <h3>{article.title}</h3>
                <span className="blog-secondary-read">{article.readTime}</span>
              </div>
              <ArrowRight
                className="blog-secondary-arrow"
                aria-hidden="true"
                size={18}
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrustAndContentSections() {
  return (
    <>
      <ClientsSection />
      <ContentSection />
    </>
  );
}

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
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

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const ctx = gsap.context(self => {
      const lines = self.selector!("[data-contact-line]") as HTMLElement[];
      const fields = self.selector!("[data-contact-field]") as HTMLElement[];
      const cta = self.selector!("[data-contact-cta]")[0];

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root, start: "top 75%", once: true },
        });
        tl.from(lines, {
          yPercent: 110,
          duration: DUR.slow,
          ease: EASE.out,
          stagger: 0.07,
        })
          .from(
            fields,
            { opacity: 0, y: 14, duration: DUR.normal, ease: EASE.out, stagger: 0.06 },
            "-=0.4"
          )
          .from(
            cta,
            { opacity: 0, y: 14, duration: DUR.normal, ease: EASE.out },
            "-=0.15"
          );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contato"
      className="contact-section"
      aria-labelledby="contact-title"
      ref={sectionRef}
    >
      <div className="content-container contact-grid">
        <div className="contact-heading">
          <h2 id="contact-title" className="contact-title">
            <span className="content-title-line">
              <span data-contact-line>Vamos construir o próximo passo</span>
            </span>
            <span className="content-title-line">
              <span data-contact-line>da sua empresa.</span>
            </span>
          </h2>
          <p data-contact-field>
            Compartilhe o momento do seu negócio. Nós avaliamos seus objetivos e
            iniciamos uma conversa prática sobre o caminho mais inteligente para
            seguir.
          </p>
        </div>
        <div className="contact-side">
          <a
            className="contact-direct-link"
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            data-contact-field
            onClick={() =>
              trackEvent("whatsapp_click", { placement: "contact_direct" })
            }
          >
            <MessageCircle size={15} aria-hidden="true" />
            <span>ou fale direto pelo WhatsApp — (11) 94342-4395</span>
          </a>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <label data-contact-field>
            Nome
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
          <label data-contact-field>
            WhatsApp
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
          <label data-contact-field>
            Empresa
            <input
              name="company"
              value={contactForm.company}
              onChange={event =>
                setContactForm({ ...contactForm, company: event.target.value })
              }
              placeholder="Nome da sua empresa"
            />
          </label>
          <label data-contact-field>
            Objetivo
            <textarea
              name="goal"
              value={contactForm.goal}
              onChange={event =>
                setContactForm({ ...contactForm, goal: event.target.value })
              }
              placeholder="Conte um pouco sobre seu negócio e seus objetivos..."
            />
          </label>
          <button
            type="submit"
            className="form-submit"
            data-contact-cta
          >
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
