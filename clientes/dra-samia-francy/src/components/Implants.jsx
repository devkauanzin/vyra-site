import { contactLink } from '../config.js';
import { WhatsAppIcon } from './Icons.jsx';

const benefits = [
  { n: '01', title: 'Mastigação com firmeza', text: 'O implante funciona como a raiz do dente e dá estabilidade para comer com conforto.' },
  { n: '02', title: 'Aparência natural', text: 'A coroa é planejada na cor e no formato dos seus dentes para se integrar ao sorriso.' },
  { n: '03', title: 'Preserva a estrutura óssea', text: 'Repor o dente ajuda a manter o osso da região e evita que os vizinhos se desloquem.' },
  { n: '04', title: 'Mais segurança para sorrir', text: 'Falar, rir e se alimentar sem a preocupação de uma prótese que se movimenta.' },
];

export default function Implants() {
  return (
    <section className="implants" id="implantes">
      <div className="container implants-grid">
        <div className="implants-copy">
          <p className="eyebrow eyebrow-light">Especialidade em destaque</p>
          <h2>Implantes que devolvem <em>o que faz falta.</em></h2>
          <p>
            Perder um dente muda a forma de mastigar, de falar e de sorrir. Com uma avaliação detalhada, a
            Dra. Sâmia indica o melhor caminho para o seu caso — de um único dente à reabilitação completa.
          </p>
          <a className="btn btn-light btn-lg" href={contactLink('Olá, Dra. Sâmia! Gostaria de agendar uma avaliação para implante dentário.')} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> Avaliação para implante
          </a>
          <p className="disclaimer">A indicação e o resultado de cada tratamento dependem da avaliação clínica individual.</p>
        </div>

        <ol className="benefit-list">
          {benefits.map(b => (
            <li key={b.n}>
              <span className="benefit-n">{b.n}</span>
              <div>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
