import { useState } from 'react';
import { contactLink } from '../config.js';
import { PlusIcon } from './Icons.jsx';

const faqs = [
  {
    q: 'Colocar implante dói?',
    a: 'O procedimento é feito com anestesia local, então você não sente dor durante a cirurgia. Nos dias seguintes pode haver um desconforto leve, que é controlado com as orientações e medicações indicadas pela doutora.',
  },
  {
    q: 'Quanto tempo leva o tratamento com implante?',
    a: 'Depende de cada caso: quantidade de dentes, condição do osso e necessidade de procedimentos complementares. Na avaliação você recebe um cronograma com todas as etapas.',
  },
  {
    q: 'Qualquer pessoa pode fazer implante?',
    a: 'A maioria dos adultos com boa saúde geral pode, mas algumas condições precisam ser avaliadas antes. Por isso cada tratamento começa com uma avaliação clínica e, se necessário, exames de imagem.',
  },
  {
    q: 'O consultório atende outras especialidades?',
    a: 'Sim. Além de implantes e reabilitação oral, atendemos todas as especialidades odontológicas, da limpeza e restaurações à estética do sorriso.',
  },
  {
    q: 'Como faço para agendar?',
    a: 'É só chamar pelo WhatsApp ou preencher o formulário desta página. Respondemos com os horários disponíveis e as formas de pagamento.',
  },
];

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="section faq" id="duvidas">
      <div className="container faq-grid">
        <div className="faq-intro">
          <p className="eyebrow">Dúvidas frequentes</p>
          <h2>Perguntas que <em>ouvimos</em> no consultório.</h2>
          <p>Não encontrou a sua dúvida? Mande uma mensagem — teremos prazer em responder.</p>
          <a className="btn btn-ghost" href={contactLink('Olá, Dra. Sâmia! Tenho uma dúvida sobre um tratamento.')} target="_blank" rel="noopener noreferrer">
            Tirar uma dúvida
          </a>
        </div>

        <div className="faq-list">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className={`faq-item${isOpen ? ' is-open' : ''}`}>
                <h3>
                  <button aria-expanded={isOpen} aria-controls={`faq-${i}`} id={`faq-q-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                    {item.q}
                    <PlusIcon />
                  </button>
                </h3>
                <div className="faq-answer" id={`faq-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                  <div><p>{item.a}</p></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
