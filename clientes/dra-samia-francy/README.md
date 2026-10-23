# Site — Dra. Sâmia Francy (Odontologia · Diamantina/MG)

Site institucional em **React + Vite + CSS**, focado em agendamentos pelo WhatsApp.

## Rodar e publicar

```bash
npm install
npm run dev      # desenvolvimento em http://localhost:5173
npm run build    # gera a pasta dist/ pronta para publicar
npm run preview  # testa o build localmente
```

O conteúdo de `dist/` pode ser enviado para qualquer hospedagem estática (Hostinger, Netlify, Vercel, GitHub Pages). Os caminhos são relativos, então funciona também em subpastas.

## Antes de publicar — preencha em `src/config.js`

- **`whatsapp`**: número completo, só dígitos (ex.: `5538999999999`). Enquanto estiver incompleto, os botões abrem o Direct do Instagram.
- **`cro`**: número de inscrição (ex.: `CRO-MG 00000`). O Código de Ética Odontológica exige o CRO na publicidade.

## Estrutura

- `src/config.js` — dados do consultório (nome, endereço, WhatsApp, Instagram, CRO)
- `src/components/` — uma seção por arquivo: Header, Hero, Marquee, About, Treatments, Implants, Journey, Faq, Booking, Footer
- `src/styles.css` — paleta (creme e vinho do monograma SF), tipografia e responsividade
- `public/img/` — fotos da doutora (recortadas e otimizadas a partir do material enviado)
