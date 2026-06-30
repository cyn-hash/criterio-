export interface CityParty {
  id: string;
  name: string;
  date: string;
  status: 'CONFIRMADO' | 'PRÓXIMAMENTE';
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
}

export interface ServiceOffer {
  id: string;
  title: string;
  description: string;
  iconName: string; // lucide-react icon name
}

export interface FlowStep {
  number: string;
  title: string;
  description: string;
}

export interface ContactFormData {
  nombre: string;
  empresa: string;
  email: string;
  telefono: string;
  ciudadGira?: string;
  mensaje: string;
}
