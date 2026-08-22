# source-assets/interactive

Fontes de mídia do Cursor Scrub Hero que **não** devem ser servidas pelo site
(por isso ficam fora de `client/public`, onde o Vite copia tudo para `dist`).

## Arquivos

- **`bsx-system-master.mp4`** — arquivo-fonte original (1280×720, 24fps, H.264+AAC,
  ~2 MB). Nunca usado diretamente na interface; é a fonte para gerar qualquer
  variante `scrub.mp4` futura.
- **`bsx-system-scrub-gop1-baseline.mp4`** — cópia técnica da primeira versão
  aprovada do scrub (GOP 1 / all-intra, 13.3 MB). Mantida como referência de
  qualidade/responsividade caso uma reotimização futura precise comparar contra
  o baseline original.

## Reprodução das variantes de GOP testadas

Comparação de otimização (2026-08-22): GOP1 (baseline) vs GOP2/GOP3/GOP4,
mesmo CRF/preset/resolução/fps/codec — variando apenas o intervalo de
keyframes. GOP2 e GOP3 foram descartados após a decisão (recriáveis a partir
do master com os comandos abaixo, se precisar comparar de novo):

```bash
ffmpeg -i bsx-system-master.mp4 -an -c:v libx264 -crf 18 -preset medium \
  -g 2 -keyint_min 2 -sc_threshold 0 -pix_fmt yuv420p -movflags +faststart \
  bsx-system-scrub-gop2.mp4

ffmpeg -i bsx-system-master.mp4 -an -c:v libx264 -crf 18 -preset medium \
  -g 3 -keyint_min 3 -sc_threshold 0 -pix_fmt yuv420p -movflags +faststart \
  bsx-system-scrub-gop3.mp4

ffmpeg -i bsx-system-master.mp4 -an -c:v libx264 -crf 18 -preset medium \
  -g 4 -keyint_min 4 -sc_threshold 0 -pix_fmt yuv420p -movflags +faststart \
  bsx-system-scrub-gop4.mp4
```

**GOP4 venceu** (6.4 MB, -52% vs. baseline) e foi promovido a
`client/public/assets/interactive/bsx-system-scrub.mp4` — o Hero de produção
não precisou de nenhuma alteração de componente, só o arquivo mudou.

## Versionamento

Este diretório é versionado no git (não está no `.gitignore`). Os dois
arquivos aqui somam ~15 MB — aceitável para preservar a fonte e o baseline de
qualidade sem que o Vite os inclua acidentalmente no build.
