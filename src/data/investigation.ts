
export type ActId = 1 | 2 | 3;

export interface InvestigationAct {
  id: ActId;
  title: string;
  description: string;
}

export interface Clue {
  id: string;
  actId: ActId;
  title: string;
  description: string;
}

export const investigationActs: InvestigationAct[] = [
  {
    id: 1,
    title: 'La fissure',
    description: 'Les premières incohérences apparaissent.',
  },
  {
    id: 2,
    title: 'La friction',
    description: 'Les contradictions commencent à révéler une vérité.',
  },
  {
    id: 3,
    title: 'La faille',
    description: 'Les dernières pièces du puzzle prennent leur sens.',
  },
];

export const clues: Clue[] = [
  // ACTE I
  {
  id: 'clue-01',
  actId: 1,
  title: 'Une promesse contradictoire',
  description: 'Une information concernant la livraison change lorsque vous interagissez avec le site.'
},
  {
    id: 'clue-02',
    actId: 1,
    title: 'Une disponibilité impossible',
    description: 'Un produit annoncé en stock devient soudainement indisponible au moment de l’achat.',
  },
  {
    id: 'clue-03',
    actId: 1,
    title: 'Une anomalie temporelle',
    description: 'Une incohérence dans les données temporelles.',
  },

  // ACTE II
  {
    id: 'clue-04',
    actId: 2,
    title: 'Un comportement inattendu',
    description: 'WATTSON ne semble pas toujours répondre de la même manière.',
  },
  {
    id: 'clue-05',
    actId: 2,
    title: 'Deux versions de la vérité',
    description: 'Deux informations du site semblent se contredire.',
  },
  {
    id: 'clue-06',
    actId: 2,
    title: 'Une distribution inégale',
    description: 'Certains secteurs semblent être laissés de côté.',
  },

  // ACTE III
  {
    id: 'clue-07',
    actId: 3,
    title: 'Une commande mystérieuse',
    description: 'Une commande révèle une information troublante.',
  },
  {
    id: 'clue-08',
    actId: 3,
    title: 'Une décision enregistrée',
    description: 'Une ancienne décision du système refait surface.',
  },
  {
    id: 'clue-09',
    actId: 3,
    title: 'La vérité derrière le système',
    description: 'Les dernières informations révèlent le rôle d’EQUILIBRIUM.',
  },
];
