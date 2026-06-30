import { CityParty, BenefitItem, ServiceOffer, FlowStep } from './types';

export const citiesData: CityParty[] = [
  {
    id: 'bcn',
    name: 'Barcelona',
    date: '11 julio 2026',
    status: 'PRÓXIMAMENTE',
  },
  {
    id: 'mad',
    name: 'Madrid',
    date: '25 julio 2026',
    status: 'PRÓXIMAMENTE',
  },
  {
    id: 'val',
    name: 'Valencia',
    date: '01 agosto 2026',
    status: 'PRÓXIMAMENTE',
  },
  {
    id: 'mqa',
    name: 'Málaga / Marbella',
    date: '14 agosto 2026',
    status: 'PRÓXIMAMENTE',
  }
];

export const benefitsData: BenefitItem[] = [
  {
    id: 'promotoras',
    title: 'Para promotoras y giras',
    description: 'Una propuesta de valor añadido para el público sin coste ni carga operativa extra. Nosotros nos encargamos de cerrar la sala, coordinar la logística y gestionar toda la noche, mientras vosotros os centráis en el concierto. Refuerza la experiencia del fan y genera contenido y conversación alrededor de la gira.',
  },
  {
    id: 'salas',
    title: 'Para salas y discotecas',
    description: 'Acceso directo a un público que ya está en modo fiesta y dispuesto a seguir la noche. Conexión inmediata con el público de la gira sin necesidad de hacer marketing propio para ese evento. Garantía de afluencia y visibilidad asociada al nombre del artista, con toda la gestión de coordinación con la promotora ya resuelta por nuestra parte.',
  }
];

export const servicesData: ServiceOffer[] = [
  {
    id: 'gestion',
    title: 'Gestión integral de la sala',
    description: 'Búsqueda, negociación y cierre de la sala receptora idónea en cada ciudad de la gira para albergar el after party oficial.',
    iconName: 'Building2',
  },
  {
    id: 'coordinacion',
    title: 'Coordinación con la promotora y el booking',
    description: 'Somos el canal unificado y el puente de comunicación entre el equipo de la gira, mánagers y la dirección de la sala.',
    iconName: 'Shuffle',
  },
  {
    id: 'produccion',
    title: 'Producción del evento',
    description: 'Supervisión técnica de sonido, iluminación, desarrollo creativo de la ambientación, y coordinación del DJ de la gira o artista invitado.',
    iconName: 'Sliders',
  },
  {
    id: 'comunicacion',
    title: 'Comunicación y promoción',
    description: 'Planificación de la difusión para maximizar el sold out de la fiesta, garantizando alcance orgánico e impacto estratégico en redes.',
    iconName: 'Megaphone',
  }
];

export const flowStepsData: FlowStep[] = [
  {
    number: '01',
    title: 'Contacta con nosotros',
    description: 'Nos cuentas los detalles clave de la gira: el artista, los géneros musicales, las ciudades y las fechas que necesitas cubrir.',
  },
  {
    number: '02',
    title: 'Cerramos la sala y los detalles',
    description: 'Encontramos, negociamos y aseguramos la sala perfecta en cada plaza, ocupándonos de toda la logística de producción y de los acuerdos.',
  },
  {
    number: '03',
    title: 'Disfruta de la noche',
    description: 'El día del evento todo fluye bajo nuestro control absoluto: el equipo de la gira y el público viven una noche a la altura del show principal.',
  }
];
