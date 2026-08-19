/** CTA primário da BSX: um único rótulo de ação, tracking consistente e microinteração contida. */
import { ArrowRight, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/siteData";
import { trackEvent } from "@/lib/tracking";

type WhatsAppButtonProps = {
  compact?: boolean;
  placement?: string;
  label?: string;
  /** Evento extra de funil disparado junto de `whatsapp_click`. */
  event?: string;
  withArrow?: boolean;
};

export function WhatsAppButton({
  compact = false,
  placement = "cta",
  label,
  event,
  withArrow = false,
}: WhatsAppButtonProps) {
  return (
    <a
      className={compact ? "whatsapp-button compact" : "whatsapp-button"}
      href={whatsappLink}
      target="_blank"
      rel="noreferrer"
      onClick={() => {
        if (event) trackEvent(event, { placement });
        trackEvent("whatsapp_click", { placement });
      }}
    >
      <MessageCircle
        aria-hidden="true"
        size={compact ? 15 : 17}
        strokeWidth={2.2}
      />
      <span>{label ?? (compact ? "WhatsApp" : "Falar com a BSX")}</span>
      {withArrow && (
        <ArrowRight className="button-arrow" aria-hidden="true" size={16} />
      )}
    </a>
  );
}
