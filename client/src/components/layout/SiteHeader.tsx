/** Navegação fixa: transparente no topo, superfície escura translúcida após o scroll. */
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navigation } from "@/lib/siteData";
import { AssetImage } from "@/components/media/AssetImage";
import { WhatsAppButton } from "@/components/brand/WhatsAppButton";

const SCROLL_THRESHOLD = 32;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      setScrolled(window.scrollY > SCROLL_THRESHOLD);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <a href="#home" className="header-logo" aria-label="BSX Marketing — Início">
        <AssetImage
          src="/assets/brand/bsx-logo.webp"
          alt="BSX Marketing"
          className="header-logo-img"
        />
      </a>
      <nav
        className={`site-nav ${menuOpen ? "is-open" : ""}`}
        aria-label="Navegação principal"
      >
        {navigation.map(([label, href]) => (
          <a
            key={label}
            href={href}
            onClick={() => setMenuOpen(false)}
            className={label === "Home" ? "active" : ""}
            aria-current={label === "Home" ? "page" : undefined}
          >
            {label}
          </a>
        ))}
        <div className="mobile-contact">
          <WhatsAppButton placement="header_mobile" />
        </div>
      </nav>
      <div className="header-actions">
        <WhatsAppButton compact placement="header" />
        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen(value => !value)}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  );
}
