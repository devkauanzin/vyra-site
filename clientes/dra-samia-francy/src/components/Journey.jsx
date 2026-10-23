const steps = [
  { n: '01', title: 'Você chama no WhatsApp', text: 'Conte o que está sentindo ou o que deseja mudar. Respondemos e agendamos o melhor horário.' },
  { n: '02', title: 'Avaliação no consultório', text: 'Exame clínico completo e, quando necessário, exames de imagem para entender o seu caso.' },
  { n: '03', title: 'Plano de tratamento', text: 'Você recebe as opções explicadas com clareza: etapas, prazos e investimento.' },
  { n: '04', title: 'Tratamento e acompanhamento', text: 'Cuidamos de cada etapa e seguimos acompanhando para o resultado durar.' },
];

export default function Journey() {
  return (
    <section className="section journey">
      <div className="container">
        <div className="section-head section-head-center">
          <p className="eyebrow">Como funciona</p>
          <h2>Do primeiro contato ao <em>novo sorriso.</em></h2>
        </div>
        <ol className="journey-grid">
          {steps.map(s => (
            <li key={s.n} className="journey-step">
              <span className="journey-n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
