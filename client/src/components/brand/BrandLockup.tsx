/** Marca BSX. Se os arquivos de logo ainda não foram fornecidos, cai para o wordmark
 *  tipográfico — o nome real da empresa, nunca uma imagem substituta. */
import { useState } from "react";

export function BrandLockup() {
  const [logoMissing, setLogoMissing] = useState(false);

  return (
    <a
      href="#home"
      className="brand-lockup"
      aria-label="BSX Marketing — Início"
    >
      {logoMissing ? (
        <span className="brand-fallback" aria-hidden="true">
          BSX<small>Marketing</small>
        </span>
      ) : (
        <>
          <img
            className="brand-symbol"
            src="/assets/brand/bsx-symbol.png"
            alt=""
            aria-hidden="true"
            onError={event => {
              event.currentTarget.style.display = "none";
            }}
          />
          <img
            className="brand-wordmark"
            src="/assets/brand/bsx-logo.webp"
            alt="BSX Marketing"
            onError={() => {
              setLogoMissing(true);
              if (import.meta.env.DEV) {
                console.warn(
                  "[BSX] Asset ausente: /assets/brand/bsx-logo.webp — ver client/public/assets/README.md"
                );
              }
            }}
          />
        </>
      )}
    </a>
  );
}
