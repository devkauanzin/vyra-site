import { useState } from 'react';
import { clinic, contactLink, instagramUrl, mapsEmbed, mapsUrl } from '../config.js';
import { WhatsAppIcon, PinIcon, InstagramIcon } from './Icons.jsx';

const options = ['Implantes dentários', 'Reabilitação oral', 'Próteses', 'Estética do sorriso', 'Clínica geral / check-up', 'Harmonização orofacial', 'Ainda não sei'];
const periods = ['Manhã', 'Tarde', 'Sem preferência'];

export default function Booking() {
  const [form, setForm] = useState({ name: '', treatment: options[0], period: periods[2], message: '' });

  const update = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = e => {
    e.preventDefault();
    const text = [
      `Olá, Dra. Sâmia! Me chamo ${form.name.trim()} e gostaria de agendar uma avaliação.`,
      `Interesse: ${form.treatment}`,
      `Melhor período: ${form.period}`,
      form.message.trim() && `Mensagem: ${form.message.trim()}`,
    ].filter(Boolean).join('\n');
    window.open(contactLink(text), '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="section booking" id="agendar">
      <div className="container booking-grid">
        <div className="booking-card">
          <p className="eyebrow">Agende sua avaliação</p>
          <h2>Vamos cuidar do <em>seu sorriso?</em></h2>
          <p className="booking-lead">Preencha os dados abaixo e sua mensagem chega pronta no nosso WhatsApp.</p>

          <form className="booking-form" onSubmit={submit}>
            <label className="field field-full">
              <span>Seu nome</span>
              <input name="name" value={form.name} onChange={update} required autoComplete="name" placeholder="Como podemos te chamar?" />
            </label>
            <label className="field">
              <span>Tratamento de interesse</span>
              <select name="treatment" value={form.treatment} onChange={update}>
                {options.map(o => <option key={o}>{o}</option>)}
              </select>
            </label>
            <label className="field">
              <span>Melhor período</span>
              <select name="period" value={form.period} onChange={update}>
                {periods.map(p => <option key={p}>{p}</option>)}
              </select>
            </label>
            <label className="field field-full">
              <span>Mensagem <small>(opcional)</small></span>
              <textarea name="message" value={form.message} onChange={update} rows="3" placeholder="Conte um pouco sobre o que você precisa" />
            </label>
            <button className="btn btn-primary btn-lg field-full" type="submit">
              <WhatsAppIcon /> Enviar pelo WhatsApp
            </button>
          </form>
        </div>

        <div className="location">
          <div className="map">
            <iframe
              title={`Mapa: ${clinic.mapsQuery}`}
              src={mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="location-info">
            <a className="info-row" href={mapsUrl} target="_blank" rel="noopener noreferrer">
              <span className="info-icon"><PinIcon /></span>
              <span><strong>Onde estamos</strong>{clinic.address}<br />{clinic.city} · {clinic.state}</span>
            </a>
            <a className="info-row" href={contactLink()} target="_blank" rel="noopener noreferrer">
              <span className="info-icon"><WhatsAppIcon /></span>
              <span><strong>WhatsApp</strong>Agendamentos e dúvidas</span>
            </a>
            <a className="info-row" href={instagramUrl} target="_blank" rel="noopener noreferrer">
              <span className="info-icon"><InstagramIcon /></span>
              <span><strong>Instagram</strong>@{clinic.instagram}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
