# Assets locais da BSX

Esta pasta substitui a antiga dependência de runtime `/manus-storage/...`, que exigia
as variáveis `BUILT_IN_FORGE_API_URL` e `BUILT_IN_FORGE_API_KEY` da plataforma Manus.
Agora o projeto lê tudo de `/assets/...`, servido estaticamente pelo Vite a partir de
`client/public/`.

## Status

Nenhum arquivo binário original estava versionado no repositório (só existem os
screenshots de referência em `reference-tiles/`). Portanto **todos os arquivos abaixo
precisam ser fornecidos manualmente**. A aplicação **não quebra** sem eles: cada
imagem tem um fallback visual discreto e a ausência fica explícita no console em
desenvolvimento — ela não é mascarada.

Nenhuma imagem substituta foi gerada ou commitada.

## Arquivos esperados

| Caminho | Origem antiga (`/manus-storage/`) | Usado em | Sugestão |
|---|---|---|---|
| `brand/bsx-logo.webp` | `bsx-logo_d2f96096.webp` | `BrandLockup` (header + footer) | wordmark BSX, fundo transparente, ~400px de largura |
| `brand/bsx-symbol.png` | `bsx-mark-symbol_82bc195d.png` | `BrandLockup` + favicon | símbolo isolado, quadrado, ≥256px |
| `hero/hero-operations.jpg` | `bsx-hero-operations-2026_627899f0.jpg` | fundo do Hero (`index.css`) | foto escura e horizontal, ≥1920px, sem texto |
| `founders/diretores-bsx.png` | `diretores-bsx-marketing_88bbbfbd.png` | `StorySection` | fotografia real dos sócios, quadrada, ≥900px |
| `clients/cartao-de-todos.webp` | `cliente-cartao-de-todos_69e893b0.webp` | `ClientsSection` | logo do cliente, fundo transparente |
| `clients/cdi-piraporinha.webp` | `cliente-cdi-piraporinha_b5e419e3.webp` | `ClientsSection` | idem |
| `clients/amor-saude.webp` | `cliente-amor-saude_ace4fb25.webp` | `ClientsSection` | idem |
| `clients/essencial-estetica.webp` | `cliente-essencial-estetica_e066c2e3.webp` | `ClientsSection` | idem |
| `clients/grupo-evaristo.webp` | `cliente-evaristo_16a3f396.webp` | `ClientsSection` | idem |
| `clients/eunice-chaves.webp` | `cliente-eunice_c5033d4d.webp` | `ClientsSection` | idem |
| `blog/pacientes-particulares.webp` | `artigo-pacientes_eb867e3e.webp` | `ContentSection` | capa do artigo, ~1.46:1 |
| `blog/trafego-pago-clinicas.webp` | `artigo-trafego_994f453a.webp` | `ContentSection` | idem |
| `blog/marca-forte-agenda-cheia.png` | `artigo-branding_13a2a85d.png` | `ContentSection` | idem |
| `institutional/story-texture.jpg` | `bsx-story-texture_a891f080.jpg` | textura da `StorySection` | opcional — a seção funciona sem |

### Removidos por não serem mais usados

- `bsx-quote-texture_a331b76d.jpg` — o Manifesto deixou de usar textura na Sprint 3.
- `bsx-solutions-texture_1da699dc.jpg` — a nova SolutionsSection não usa textura de fundo.
- `bsx-marketing-bg02_4b657b26.webp` — a fotografia genérica saiu da WhySection na Sprint 6.

## Como preencher

Coloque os arquivos com exatamente os nomes acima dentro de cada subpasta.
Não é necessário mexer em código: os caminhos já apontam para cá.
