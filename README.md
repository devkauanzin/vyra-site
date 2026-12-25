# VYRA Agência

Site institucional da VYRA Agência: sites, landing pages e sistemas personalizados.

## Stack

- **Astro** com saída 100% estática e **TypeScript** no modo mais rigoroso
- **GSAP** (ScrollTrigger e SplitText) para animações ligadas à rolagem e **Lenis** para rolagem suave
- **Mona Sans Variable**: a largura e o peso das letras fazem parte das animações
- **ESLint** (com regras de acessibilidade), **Prettier** e **GitHub Actions**

## Como rodar

Requer Node.js 22.23.4 ou mais novo.

```bash
npm ci
npm run dev
```

| Comando           | O que faz                                |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Servidor local                           |
| `npm run build`   | Gera o site em `dist/`                   |
| `npm run preview` | Abre localmente o que foi gerado         |
| `npm run format`  | Formata o código                         |
| `npm run check`   | Formatação, lint, tipos e build (CI usa) |

## Estrutura

```text
src/
  assets/       Imagens otimizadas no build
  components/
    ui/         Peças pequenas (símbolo, botão, ícone)
    layout/     Header, rodapé e WhatsApp flutuante
    sections/   Seções da página, na ordem em que aparecem
    mockups/    Cenas dos serviços: landing page, site e sistema de exemplo
  config/       Contatos, títulos e navegação
  lib/          Animação e tema
  styles/       Cores dos dois temas e base
public/         Favicon e imagem de compartilhamento
```

## Configuração

Copie `.env.example` para `.env`. Na hospedagem, cadastre as mesmas variáveis.

| Variável          | Para que serve                                              |
| ----------------- | ----------------------------------------------------------- |
| `PUBLIC_SITE_URL` | Domínio final. Gera canonical, sitemap e a imagem dos links |

Telefone, mensagem do WhatsApp, link do VYRA Studio, título e descrição ficam em `src/config/site.ts`.

## Movimento

As animações seguem a preferência do sistema. Com "reduzir movimento" ligado, o site abre na
versão estática e oferece o botão **Ativar movimento**. A escolha fica salva no navegador e pode
ser trocada no rodapé.

## Publicação

Comando de build: `npm run build`. Diretório de saída: `dist`.

O site precisa de build. O GitHub Pages no modo "Deploy from a branch" não faz esse passo.
