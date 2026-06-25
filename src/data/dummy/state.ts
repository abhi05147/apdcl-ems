import type { CircleData, KPIData } from '../../types';

export const stateKPI: KPIData = {
  energyInput: 13172,
  energyBilled: 11315,
  billingEff: 85.9,
  collectionEff: 100.3,
  atcLoss: 13.8,
};

export const circles: CircleData[] = [
  { id: 'gec-i',      name: 'GEC-I',      energyInput: 1820, energyBilled: 1710, billingEff: 93.9, collectionEff: 101.2, atcLoss: 6.1  },
  { id: 'gec-ii',     name: 'GEC-II',     energyInput: 1380, energyBilled: 1270, billingEff: 92.0, collectionEff: 100.5, atcLoss: 8.0  },
  { id: 'tezpur',     name: 'Tezpur',     energyInput: 670,  energyBilled: 558,  billingEff: 83.3, collectionEff: 100.1, atcLoss: 16.7 },
  { id: 'nagaon',     name: 'Nagaon',     energyInput: 1044, energyBilled: 855,  billingEff: 81.8, collectionEff: 100.1, atcLoss: 18.1 },
  { id: 'jorhat',     name: 'Jorhat',     energyInput: 490,  energyBilled: 426,  billingEff: 86.9, collectionEff: 100.8, atcLoss: 13.1 },
  { id: 'dibrugarh',  name: 'Dibrugarh',  energyInput: 480,  energyBilled: 418,  billingEff: 87.1, collectionEff: 100.4, atcLoss: 12.9 },
  { id: 'tinsukia',   name: 'Tinsukia',   energyInput: 590,  energyBilled: 488,  billingEff: 82.7, collectionEff: 100.0, atcLoss: 17.3 },
  { id: 'barpeta',    name: 'Barpeta',    energyInput: 650,  energyBilled: 527,  billingEff: 81.1, collectionEff: 99.8,  atcLoss: 18.9 },
  { id: 'lakhimpur',  name: 'Lakhimpur',  energyInput: 560,  energyBilled: 455,  billingEff: 81.3, collectionEff: 100.2, atcLoss: 18.7 },
  { id: 'dhubri',     name: 'Dhubri',     energyInput: 450,  energyBilled: 352,  billingEff: 78.2, collectionEff: 99.5,  atcLoss: 21.8 },
  { id: 'rangiya',    name: 'Rangiya',    energyInput: 440,  energyBilled: 374,  billingEff: 85.0, collectionEff: 100.3, atcLoss: 15.0 },
  { id: 'ivesagor',   name: 'Ivesagor',   energyInput: 530,  energyBilled: 433,  billingEff: 81.7, collectionEff: 100.0, atcLoss: 18.3 },
  { id: 'cachar',     name: 'Cachar',     energyInput: 735,  energyBilled: 587,  billingEff: 79.9, collectionEff: 99.9,  atcLoss: 20.1 },
  { id: 'silchar',    name: 'Silchar',    energyInput: 480,  energyBilled: 374,  billingEff: 77.9, collectionEff: 99.7,  atcLoss: 22.1 },
  { id: 'kokrajhar',  name: 'Kokrajhar',  energyInput: 650,  energyBilled: 482,  billingEff: 74.2, collectionEff: 99.5,  atcLoss: 25.8 },
  { id: 'hailakandi', name: 'Hailakandi', energyInput: 380,  energyBilled: 291,  billingEff: 76.6, collectionEff: 99.3,  atcLoss: 23.4 },
  { id: 'nalbari',    name: 'Nalbari',    energyInput: 460,  energyBilled: 385,  billingEff: 83.7, collectionEff: 100.2, atcLoss: 16.3 },
  { id: 'goalpara',   name: 'Goalpara',   energyInput: 410,  energyBilled: 326,  billingEff: 79.5, collectionEff: 99.8,  atcLoss: 20.5 },
  { id: 'karimganj',  name: 'Karimganj',  energyInput: 360,  energyBilled: 264,  billingEff: 73.3, collectionEff: 99.4,  atcLoss: 26.7 },
  { id: 'golaghat',   name: 'Golaghat',   energyInput: 340,  energyBilled: 261,  billingEff: 76.8, collectionEff: 99.6,  atcLoss: 23.2 },
];
