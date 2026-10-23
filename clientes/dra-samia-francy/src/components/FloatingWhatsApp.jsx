import { contactLink } from '../config.js';
import { WhatsAppIcon } from './Icons.jsx';

export default function FloatingWhatsApp() {
  return (
    <a className="float-wa" href={contactLink()} target="_blank" rel="noopener noreferrer" aria-label="Agendar pelo WhatsApp">
      <WhatsAppIcon />
    </a>
  );
}
