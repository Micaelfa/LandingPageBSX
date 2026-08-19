/** Corporate editorial dark: institutional, proof, content, contact, and footer sections retained as focused modules. */
import { FormEvent, useState } from "react";
import { ArrowRight, Compass, MessageCircle } from "lucide-react";
import {
  articles,
  buildWhatsappLink,
  clientLogos,
  whatsappLink,
} from "@/lib/siteData";
import { trackEvent } from "@/lib/tracking";
import { AssetImage } from "@/components/media/AssetImage";
import { BrandLockup } from "@/components/brand/BrandLockup";
import { WhatsAppButton } from "@/components/brand/WhatsAppButton";

export function StorySection() {
  return (
    <section
      id="historia"
      className="story-section"
      aria-labelledby="story-title"
    >
      <div className="story-texture" aria-hidden="true" />
      <div className="content-container story-grid">
        <div className="story-portrait-wrap" data-reveal>
          <AssetImage
            src="/assets/founders/diretores-bsx.png"
            alt="Diretores da BSX Marketing em encontro institucional"
            className="story-portrait"
            loading="lazy"
          />
        </div>
        <div className="story-copy" data-reveal>
          <p className="story-label">NOSSA HISTÓRIA</p>
          <h2 id="story-title">
            Estratégia não nasce de template. Nasce de operação.
          </h2>
          <h3>
            Conhecimento de mercado, processo e crescimento aplicado ao que
            realmente importa para o seu negócio.
          </h3>
          <p>
            A BSX reúne experiência prática em negócios de saúde com visão
            estratégica de marketing, gestão e crescimento empresarial.
          </p>
          <p>
            É a combinação de repertórios complementares que permite transformar
            intenção em plano, plano em execução e execução em uma operação mais
            consistente.
          </p>
          <a className="story-button" href="#contato">
            Conheça a visão da BSX <ArrowRight size={18} />
          </a>
          <div className="story-trail">
            <span>Marketing</span>
            <b>+</b>
            <span>Operação</span>
            <b>+</b>
            <span>Crescimento</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TrustAndContentSections() {
  return (
    <>
      <section
        id="clientes"
        className="clients-section"
        aria-labelledby="clients-title"
      >
        <div className="content-container">
          <div className="clients-heading" data-reveal>
            <p className="eyebrow">EMPRESAS QUE CONFIAM</p>
            <h2 id="clients-title">
              Empresas que escolheram crescer com mais clareza.
            </h2>
            <p>
              Parceiros que buscam uma comunicação mais profissional, decisões
              de marketing mais inteligentes e um processo comercial preparado
              para avançar.
            </p>
          </div>
          <div className="logo-grid" data-reveal>
            {clientLogos.map(([name, src]) => (
              <div className="logo-cell" key={name}>
                <AssetImage src={src} alt={`Logo ${name}`} loading="lazy" />
              </div>
            ))}
          </div>
          <div className="clients-action" data-reveal>
            <WhatsAppButton placement="clients" />
          </div>
        </div>
      </section>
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
        <BrandLockup />
        <p>Marketing, operação e crescimento com direção.</p>
        <a href="#home" aria-label="Voltar ao início">
          <Compass size={18} />
        </a>
      </div>
    </footer>
  );
}
