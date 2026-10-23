const items = ['Implantes dentários', 'Reabilitação oral', 'Próteses', 'Estética do sorriso', 'Clínica geral', 'Harmonização orofacial'];

export default function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-label="Especialidades atendidas">
      <div className="marquee-track">
        {row.map((item, i) => (
          <span key={i} aria-hidden={i >= items.length}>{item}<i>✦</i></span>
        ))}
      </div>
    </div>
  );
}
