import { contactLink } from '../config.js';
import { ImplantIcon, ToothIcon, SmileIcon, SparkleIcon, ShieldIcon, FaceIcon, ArrowIcon } from './Icons.jsx';

const treatments = [
  {
    icon: ImplantIcon,
    title: 'Implantes dentários',
    text: 'Reposição de dentes perdidos com implantes, devolvendo firmeza para mastigar e naturalidade ao sorriso.',
    featured: true,
  },
  {
    icon: ToothIcon,
    title: 'Reabilitação oral',
    text: 'Planejamento completo para recuperar função e estética quando vários dentes precisam de cuidado.',
  },
  {
    icon: ShieldIcon,
    title: 'Próteses dentárias',
    text: 'Próteses fixas e removíveis confeccionadas para se adaptar bem e trazer conforto no dia a dia.',
  },
  {
    icon: SparkleIcon,
    title: 'Estética do sorriso',
    text: 'Clareamento, restaurações estéticas e lentes de contato dental para um sorriso mais harmônico.',
  },
  {
    icon: SmileIcon,
    title: 'Clínica geral e prevenção',
    text: 'Limpeza, restaurações, canal e acompanhamento periódico para manter a saúde bucal em dia.',
  },
  {
    icon: FaceIcon,
    title: 'Harmonização orofacial',
    text: 'Procedimentos como o Skinbooster, que cuidam da hidratação e da qualidade da pele do rosto.',
  },
];

export default function Treatments() {
  return (
    <section className="section treatments" id="tratamentos">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">Tratamentos</p>
            <h2>Todas as especialidades, <em>um só cuidado.</em></h2>
          </div>
          <p className="section-note">
            Do check-up ao implante, cada tratamento começa com uma avaliação cuidadosa e um plano pensado para você.
          </p>
        </div>

        <div className="treatment-grid">
          {treatments.map(({ icon: Icon, title, text, featured }) => (
            <a
              key={title}
              className={`treatment-card${featured ? ' is-featured' : ''}`}
              href={contactLink(`Olá, Dra. Sâmia! Gostaria de saber mais sobre ${title.toLowerCase()}.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="treatment-icon"><Icon /></span>
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="treatment-link">Quero saber mais <ArrowIcon /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
