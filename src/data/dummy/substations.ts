import type { SubstationData, KPIData } from '../../types';

// Hojai ESD — 3 substations (matching screenshot)
export const hojaiKPI: KPIData = {
  energyInput: 175.93,
  energyBilled: 140.44,
  billingEff: 79.8,
  atcLoss: 20.4,
};

export const hojaiSubstations: SubstationData[] = [
  { id: 'hojai-1', esdId: 'hojai', name: 'Hojai #1', energyInput: 68.2,  energyBilled: 50.21, billingEff: 73.6, atcLoss: 24.1 },
  { id: 'hojai-2', esdId: 'hojai', name: 'Hojai #2', energyInput: 57.4,  energyBilled: 46.62, billingEff: 81.2, atcLoss: 18.7 },
  { id: 'doboka',  esdId: 'hojai', name: 'Doboka',   energyInput: 50.33, energyBilled: 43.61, billingEff: 84.2, atcLoss: 15.8 },
];

export const substationsByESD: Record<string, SubstationData[]> = {
  hojai: hojaiSubstations,
};

export const kpiByESD: Record<string, KPIData> = {
  hojai: hojaiKPI,
};
