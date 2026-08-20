# Assets locais da BSX

Esta pasta substitui a antiga dependência de runtime `/manus-storage/...`, que exigia
as variáveis `BUILT_IN_FORGE_API_URL` e `BUILT_IN_FORGE_API_KEY` da plataforma Manus.
Agora o projeto lê tudo de `/assets/...`, servido estaticamente pelo Vite a partir de
`client/public/`.

## Status

13 dos 14 arquivos foram recuperados a partir do site oficial em produção
(`https://bsxmarketing.com.br/`, domínio `wp-content/uploads/`), com autorização do
cliente. Cada um foi validado visualmente antes de ser salvo — nada foi gerado por IA
nem usado de fontes de terceiros. `institutional/story-texture.jpg` segue pendente
(ver justificativa abaixo). Para o que ainda faltar, o fallback visual de
`AssetImage`/`BrandLockup` continua ativo: a aplicação não quebra e a ausência fica
explícita no console em desenvolvimento.

## Recuperados

| Caminho local | Origem oficial (`bsxmarketing.com.br/wp-content/uploads/...`) | Dimensão | Formato |
|---|---|---|---|
| `brand/bsx-logo.webp` | `2026/07/logo-bsx-marketing.webp` | 241×158 | webp (preservado) |
| `brand/bsx-symbol.png` | `2026/07/favicon-1.png` (master do ícone do site) | 376×376 | png (preservado) |
| `hero/hero-operations.webp` | `2026/07/group-people-planning-marketing-campaign-with-laptop-charts-paper-notes-1.png` | 1920×764 | convertido PNG→WEBP (era 1,1 MB, ficou 28 KB, mesma resolução/proporção) |
| `founders/diretores-bsx.png` | `2026/08/diretores-bsx-marketing.png` | 1254×1254 | png (preservado) |
| `clients/cartao-de-todos.webp` | `2026/07/cliente-bsx-marketing-cartao-de-todos.webp` | 211×61 | webp (preservado) |
| `clients/cdi-piraporinha.webp` | `2026/07/cliente-bsx-marketing-dei-piraporinha.webp` | 211×61 | webp (preservado) |
| `clients/amor-saude.webp` | `2026/07/cliente-bsx-marketing-amor-saude-1.webp` | 211×61 | webp (preservado) |
| `clients/essencial-estetica.webp` | `2026/07/cliente-bsx-marketing-clinica-essencial-estetica.webp` | 211×61 | webp (preservado) |
| `clients/grupo-evaristo.webp` | `2026/07/cliente-bsx-marketing-grupo-evaristo.webp` | 211×61 | webp (preservado) |
| `clients/eunice-chaves.webp` | `2026/07/cliente-bsx-marketing-eunice-nutricionista.webp` | 211×61 | webp (preservado) |
| `blog/pacientes-particulares.webp` | `2026/08/como-atrair-pacientes-particular-bsx-marketing.webp` | 1586×992 | webp (preservado) |
| `blog/trafego-pago-clinicas.webp` | `2026/08/trafego-pago-para-clinicas.webp` | 2000×1299 | webp (preservado) |
| `blog/marca-forte-agenda-cheia.png` | `2026/08/blog-bsxx-marketing-img003.png` | 1586×992 | png (preservado) |

Notas de mapeamento:

- **Founders**: existem 3 revisões da mesma foto no WordPress do cliente —
  `diretores-bsx-marketing.png` (colorida), `diretores-bsx-marketing-final.png` e
  `diretores-bsx-marketing-final-1.png` (as duas últimas em preto e branco; é essa
  "final-1" que o site oficial usa ao vivo hoje). Inicialmente usei a "final-1" por
  ser a que está publicada no ar; o usuário pediu explicitamente para manter a foto
  colorida, então troquei para `diretores-bsx-marketing.png` — mesma sessão de fotos,
  mesmo enquadramento 1254×1254, apenas sem o tratamento P&B que o site oficial aplicou
  na versão "final".
- **CDI Piraporinha**: o arquivo oficial tem `dei` no nome (`cliente-bsx-marketing-dei-piraporinha.webp`),
  aparentemente um typo de quem fez o upload no WordPress. Confirmei visualmente que o
  logo é da CDI Piraporinha antes de salvar como `cdi-piraporinha.webp`.
- **Hero**: o arquivo oficial é PNG (1920×764, sem texto, foto escura de mãos em notebook —
  bate com o que o projeto esperava). Convertido para WEBP porque o PNG original carrega
  canal alfa desnecessário para uma foto opaca (1,1 MB nesse formato); a conversão foi
  feita preservando resolução, proporção e qualidade visual (sem recompressão perceptível).
  O código (`index.css`) foi atualizado de `hero-operations.jpg` para `hero-operations.webp`.
- **Blog "Marca forte, agenda cheia"**: o arquivo oficial (`blog-bsxx-marketing-img003.png`)
  é a foto do letreiro 3D da BSX numa parede de escritório — o mesmo arquivo que também
  aparece em outra seção do site oficial como `bsx-marketing-bg03.webp` (mesma imagem,
  dois uploads). Mantive apenas o uso como capa do artigo de branding, que é o que o
  projeto precisa.

## Pendente

| Caminho | Motivo |
|---|---|
| `institutional/story-texture.jpg` | Não existe uma textura abstrata equivalente no site oficial. O candidato mais próximo (`bsx-marketing-bg03.webp`) é uma fotografia do letreiro 3D da BSX em uma parede — já usada como capa do artigo "Marca forte, agenda cheia" (ver acima). Reutilizá-la aqui duplicaria a mesma imagem em duas seções da landing, então deixei pendente em vez de forçar. A seção funciona sem ela (fundo sólido). |

## Removidos por não serem mais usados

- `bsx-quote-texture_a331b76d.jpg` — o Manifesto deixou de usar textura na Sprint 3.
- `bsx-solutions-texture_1da699dc.jpg` — a nova SolutionsSection não usa textura de fundo.
- `bsx-marketing-bg02_4b657b26.webp` — a fotografia genérica saiu da WhySection na Sprint 6.

## Como preencher o que falta

Coloque o arquivo com exatamente o nome acima dentro da subpasta correspondente.
Não é necessário mexer em código: os caminhos já apontam para cá.
