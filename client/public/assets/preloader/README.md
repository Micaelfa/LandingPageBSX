# Assets do BrandPreloader — uso exclusivo em `/lab/preloader`

## `bsx-lockup-reference.png` (150×150)

Cópia de `C:\Users\Micael\Desktop\bsx-marketing.png`, fornecida pelo usuário nesta sessão.
É a versão de MAIOR resolução disponível do lockup completo "BSX + Marketing" (as outras
cópias — `bsx-marketing.webp` e `bsx-marketing (1).jpeg`, ambas 128×128 — vieram do mesmo
lote no Downloads do usuário).

**Diferença importante em relação aos assets em `../brand/`:** `brand/bsx-logo.webp` e
`brand/bsx-symbol.png` estão confirmados como extraídos do site oficial
(`bsxmarketing.com.br/wp-content/uploads/...`, ver `../README.md`). Este arquivo **não**
tem essa proveniência confirmada — tem formato de foto de perfil (quadrado, fundo preto
sólido embutido, sem canal alfa, 24bpp RGB) e resolução baixa (150×150), condizente com
export de rede social, não com um master de marca.

Ele é usado apenas como frame final (crossfade) do preloader experimental em
`/lab/preloader`, porque é a única fonte disponível que mostra o lockup "BSX" completo
com as três letras (B, S, X) — `brand/bsx-logo.webp` no header hoje mostra só o
ícone/swoosh, sem letras legíveis, e `brand/bsx-symbol.png` é só o X isolado.

**Não usar este arquivo em Header, Footer, SEO, Open Graph, favicon ou qualquer
material estático.** Antes de qualquer integração em produção, substituir por um export
oficial de maior resolução (idealmente com fundo transparente).
