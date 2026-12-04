
import everchargeImage from '../assets/products/evercharge.jpg';
import timewattImage from '../assets/products/timewatt.jpg';
import warmhomeImage from '../assets/products/warmhome.jpg';
import voltXImage from '../assets/products/volt-x.jpg';

export interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  stock: number;
  features: string[];
  icon: string;
  image: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'EVERCHARGE',
    category: 'Stockage énergétique',
    description:
      'Une solution de stockage intelligente conçue pour accompagner vos besoins énergétiques au quotidien.',
    price: 849,
    stock: 18,
    features: [
      'Stockage haute capacité',
      'Gestion intelligente de l’énergie',
      'Suivi de consommation en temps réel',
    ],
    icon: 'battery',
    image: everchargeImage,
  },
  {
    id: 2,
    name: 'TIMEWATT',
    category: 'Gestion énergétique',
    description:
      'Un système intelligent qui vous aide à organiser et optimiser vos périodes de consommation.',
    price: 429,
    stock: 12,
    features: [
      'Programmation des cycles énergétiques',
      'Suivi des périodes de consommation',
      'Interface de gestion intuitive',
    ],
    icon: 'zap',
    image: timewattImage,
  },
  {
    id: 3,
    name: 'WARMHOME',
    category: 'Confort domestique',
    description:
      'Une solution connectée pour améliorer le confort thermique et la gestion énergétique de votre habitation.',
    price: 599,
    stock: 24,
    features: [
      'Régulation thermique intelligente',
      'Programmation personnalisable',
      'Contrôle à distance',
    ],
    icon: 'home',
    image: warmhomeImage,
  },
  {
    id: 4,
    name: 'VOLT-X',
    category: 'Alimentation électrique',
    description:
      'Un équipement de nouvelle génération conçu pour assurer une alimentation électrique stable et maîtrisée.',
    price: 329,
    stock: 15,
    features: [
      'Protection contre les variations de tension',
      'Surveillance électrique intégrée',
      'Installation simplifiée',
    ],
    icon: 'shield',
    image: voltXImage,
  },
];
