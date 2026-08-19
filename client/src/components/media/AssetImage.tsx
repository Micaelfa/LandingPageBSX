/** Imagem de projeto com falha segura: se o arquivo ainda não foi fornecido, o layout
 *  não quebra e a ausência fica explícita (moldura tracejada + aviso em desenvolvimento).
 *  Ver client/public/assets/README.md. */
import type { ImgHTMLAttributes } from "react";

/** Pixel transparente — evita o ícone de imagem quebrada do navegador. */
const EMPTY_PIXEL =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

type AssetImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  alt: string;
};

export function AssetImage({ src, alt, ...rest }: AssetImageProps) {
  return (
    <img
      src={src}
      alt={alt}
      onError={event => {
        const element = event.currentTarget;
        if (element.dataset.assetMissing) return;
        element.dataset.assetMissing = "true";
        element.src = EMPTY_PIXEL;
        if (import.meta.env.DEV) {
          console.warn(
            `[BSX] Asset ausente: ${src}\n` +
              `Coloque o arquivo em client/public${src} — ver client/public/assets/README.md`
          );
        }
      }}
      {...rest}
    />
  );
}
