// Dados da marca. Os campos marcados como PLACEHOLDER precisam ser
// confirmados pela Dra. Marília antes de publicar.
export const site = {
  nome: 'Dra. Marília Façanha',
  nomeCurto: 'Marília Façanha',
  papel: 'Médica',
  crm: 'CRM-CE 19.374',
  formacao: 'Universidade Federal do Ceará',
  area: 'Nutrologia e Longevidade',
  cidade: 'Fortaleza · Ceará', // PLACEHOLDER — confirmar cidade/UF
  whatsappNumero: '5585999999999', // PLACEHOLDER — número real
  whatsappTexto: 'Olá, Dra. Marília! Vim pelo site e gostaria de agendar uma avaliação.',
  instagram: 'https://instagram.com/', // PLACEHOLDER
  email: 'contato@dramariliafacanha.com.br', // PLACEHOLDER
} as const;

export const whatsappUrl = `https://wa.me/${site.whatsappNumero}?text=${encodeURIComponent(
  site.whatsappTexto
)}`;

export const navLinks = [
  { href: '#abordagem', label: 'Abordagem' },
  { href: '#cuidado', label: 'Cuidado' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#contato', label: 'Contato' },
] as const;
