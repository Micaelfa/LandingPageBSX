/** Corporate editorial dark: visible BSX mark and wordmark reused in page chrome. */
export function BrandLockup() {
  return (
    <a
      href="#home"
      className="brand-lockup"
      aria-label="BSX Marketing — Início"
    >
      <img
        className="brand-symbol"
        src="/manus-storage/bsx-mark-symbol_82bc195d.png"
        alt=""
        aria-hidden="true"
      />
      <img
        className="brand-wordmark"
        src="/manus-storage/bsx-logo_d2f96096.webp"
        alt="BSX Marketing"
      />
    </a>
  );
}
