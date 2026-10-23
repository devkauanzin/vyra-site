import { clinic, contactLink } from '../config.js';
import { CheckIcon } from './Icons.jsx';

const values = [
  'Avaliação completa antes de qualquer tratamento',
  'Plano explicado com clareza, etapa por etapa',
  'Consultório acolhedor no Centro Histórico',
  'Atendimento em todas as especialidades odontológicas',
];

export default function About() {
  return (
    <section className="section about" id="sobre">
      <div className="container about-grid">
        <div className="about-media">
          <img
            src="./img/dra-samia-consultorio.jpg"
            alt={`${clinic.name} no consultório, em frente à porta do Consultório 1`}
            width="1170"
            height="1356"
            loading="lazy"
          />
          <div className="about-badge">
            <span className="script">Bem-vindo</span>
            <small>ao nosso consultório</small>
          </div>
        </div>

        <div className="about-copy">
          <p className="eyebrow">Sobre a doutora</p>
          <h2>Transformar vidas através da <em>reabilitação oral.</em></h2>
          <p>
            Para a {clinic.name}, devolver um sorriso é devolver confiança: a liberdade de mastigar bem, falar com
            segurança e sorrir sem esconder os dentes. É esse o propósito que guia cada atendimento no consultório.
          </p>
          <p>
            Com foco em implantes e reabilitação oral, o consultório também reúne as demais especialidades
            odontológicas, para que você cuide da saúde da boca em um só lugar, com quem já conhece a sua história.
          </p>
          <ul className="check-list">
            {values.map(v => <li key={v}><CheckIcon />{v}</li>)}
          </ul>
          <div className="about-sign">
            <span className="script">Sâmia Francy</span>
            <small>{clinic.role}{clinic.cro ? ` · ${clinic.cro}` : ''}</small>
          </div>
          <a className="btn btn-primary" href={contactLink('Olá, Dra. Sâmia! Gostaria de conhecer o consultório e agendar uma avaliação.')} target="_blank" rel="noopener noreferrer">
            Agendar uma conversa
          </a>
        </div>
      </div>
    </section>
  );
}
