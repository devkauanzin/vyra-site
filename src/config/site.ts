const whatsappNumber = '5538999528961';
const whatsappMessage = 'Olá! Conheci a VYRA pelo site e gostaria de conversar sobre um projeto.';

/** Dados institucionais usados em todo o site. */
export const site = {
  name: 'VYRA Agência',
  lang: 'pt-BR',
  title: 'VYRA Agência | Sites, Landing Pages e Sistemas Digitais',
  description:
    'Criamos sites, landing pages e sistemas personalizados para empresas que querem crescer através da tecnologia.',
  whatsapp: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
  whatsappLabel: '+55 38 99952-8961',
  studioUrl: import.meta.env.PUBLIC_VYRA_STUDIO_URL || undefined,
} as const;

export const navigation = [
  { label: 'Início', href: '/#inicio' },
  { label: 'Serviços', href: '/#servicos' },
  { label: 'Projetos', href: '/#projetos' },
  { label: 'Sobre', href: '/#sobre' },
  { label: 'Contato', href: '/#contato' },
] as const;
