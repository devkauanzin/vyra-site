/** Dados fictícios usados nas representações visuais do VYRA Studio. */
export const services = [
  { name: 'Corte', time: '40 min', price: 45 },
  { name: 'Barba', time: '30 min', price: 35 },
  { name: 'Corte e barba', time: '1 h', price: 75 },
] as const;

const price = (name: string) => services.find((service) => service.name === name)?.price ?? 0;

export const hours = [9, 10, 11, 12, 13] as const;

export const team = [
  {
    name: 'Rafael',
    bookings: [
      { hour: 9, client: 'Lucas', service: 'Corte' },
      { hour: 10, client: 'Pedro', service: 'Barba' },
      { hour: 12, client: 'André', service: 'Corte e barba' },
    ],
  },
  {
    name: 'Diego',
    bookings: [
      { hour: 9, client: 'Bruno', service: 'Corte e barba' },
      { hour: 11, client: 'Igor', service: 'Corte' },
      { hour: 13, client: 'Davi', service: 'Barba' },
    ],
  },
  {
    name: 'Caio',
    bookings: [
      { hour: 10, client: 'Téo', service: 'Corte' },
      { hour: 11, client: 'Miguel', service: 'Corte' },
      { hour: 13, client: 'Nilo', service: 'Corte e barba' },
    ],
  },
] as const;

/** Horário que o cliente marca no celular durante a apresentação. */
export const newBooking = { professional: 'Diego', hour: 10, client: 'Marcos', service: 'Corte' };

const all = team.flatMap((member) => member.bookings.map((booking) => booking.service));
const slots = team.length * hours.length;

export const before = {
  count: all.length,
  free: slots - all.length,
  revenue: all.reduce((sum, service) => sum + price(service), 0),
};

export const after = {
  count: before.count + 1,
  free: before.free - 1,
  revenue: before.revenue + price(newBooking.service),
};
