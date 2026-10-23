// Dados do consultório. Edite aqui — o site inteiro lê destas informações.
export const clinic = {
  name: 'Dra. Sâmia Francy',
  role: 'Cirurgiã-dentista',
  focus: 'Implantes e reabilitação oral',
  city: 'Diamantina',
  state: 'MG',
  address: 'Praça Dom Joaquim, Centro Histórico',
  mapsQuery: 'Praça Dom Joaquim, Diamantina - MG',
  instagram: 'drasamiafrancy',

  // WhatsApp com DDI + DDD + número, só dígitos (ex.: 5538999999999).
  // O número no Instagram aparece cortado (5538999401...). Complete-o aqui.
  // Enquanto estiver incompleto, os botões abrem o Direct do Instagram.
  whatsapp: '5538999401',

  // Exigido pelo CFO em toda publicidade odontológica. Ex.: 'CRO-MG 00000'
  cro: '',
};

const hasWhatsapp = /^\d{12,13}$/.test(clinic.whatsapp);

export function contactLink(message = 'Olá, Dra. Sâmia! Vim pelo site e gostaria de agendar uma avaliação.') {
  if (hasWhatsapp) {
    return `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(message)}`;
  }
  return `https://ig.me/m/${clinic.instagram}`;
}

export const instagramUrl = `https://www.instagram.com/${clinic.instagram}/`;
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinic.mapsQuery)}`;
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(clinic.mapsQuery)}&output=embed`;
