import type { ESDData, KPIData } from '../../types';

// Nagaon Circle — 10 ESDs (matching screenshot)
export const nagaonKPI: KPIData = {
  energyInput: 1044.6,
  energyBilled: 854.8,
  billingEff: 81.8,
  collectionEff: 100.1,
  atcLoss: 18.1,
};

export const nagaonESDs: ESDData[] = [
  { id: 'lanka',      circleId: 'nagaon', name: 'Lanka',      energyInput: 161, energyBilled: 143, billingEff: 88.8, collectionEff: 100.4, atcLoss: 11.2 },
  { id: 'hojai',      circleId: 'nagaon', name: 'Hojai',      energyInput: 176, energyBilled: 140, billingEff: 79.5, collectionEff: 100.0, atcLoss: 20.4 },
  { id: 'samaguri',   circleId: 'nagaon', name: 'Samaguri',   energyInput: 148, energyBilled: 113, billingEff: 76.4, collectionEff: 99.8,  atcLoss: 23.6 },
  { id: 'nagaon-ii',  circleId: 'nagaon', name: 'Nagaon-II',  energyInput: 130, energyBilled: 103, billingEff: 79.2, collectionEff: 100.1, atcLoss: 20.8 },
  { id: 'raha',       circleId: 'nagaon', name: 'Raha',       energyInput: 85,  energyBilled: 62,  billingEff: 72.9, collectionEff: 99.5,  atcLoss: 27.1 },
  { id: 'dhing',      circleId: 'nagaon', name: 'Dhing',      energyInput: 90,  energyBilled: 66,  billingEff: 73.3, collectionEff: 99.6,  atcLoss: 26.7 },
  { id: 'kathiatoli', circleId: 'nagaon', name: 'Kathiatoli', energyInput: 82,  energyBilled: 63,  billingEff: 76.8, collectionEff: 100.0, atcLoss: 23.2 },
  { id: 'nagaon-i',   circleId: 'nagaon', name: 'Nagaon-I',   energyInput: 75,  energyBilled: 66,  billingEff: 88.0, collectionEff: 100.2, atcLoss: 12.0 },
  { id: 'jagiroad',   circleId: 'nagaon', name: 'Jagiroad',   energyInput: 72,  energyBilled: 63,  billingEff: 87.5, collectionEff: 100.1, atcLoss: 12.5 },
  { id: 'kaliabor',   circleId: 'nagaon', name: 'Kaliabor',   energyInput: 70,  energyBilled: 62,  billingEff: 88.6, collectionEff: 100.0, atcLoss: 11.4 },
];

// Map of circleId → ESD list (extendable for other circles)
export const esdsByCircle: Record<string, ESDData[]> = {
  nagaon: nagaonESDs,
};

export const kpiByCircle: Record<string, KPIData> = {
  nagaon: nagaonKPI,
};
