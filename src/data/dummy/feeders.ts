import type { FeederData, KPIData } from '../../types';

// Hojai SS #1 — 7 feeders (matching screenshot)
export const hojai1KPI: KPIData = {
  energyInput: 68.2,
  energyBilled: 50.21,
  billingEff: 73.6,
  atcLoss: 24.1,
};

export const hojai1Feeders: FeederData[] = [
  { id: 'fdr-hji-01', substationId: 'hojai-1', name: 'FDR-HJI-01', energyInput: 12.4, energyBilled: 7.66,  billingEff: 61.8, atcLoss: 38.2, dtrCount: 15 },
  { id: 'fdr-hji-02', substationId: 'hojai-1', name: 'FDR-HJI-02', energyInput: 10.8, energyBilled: 7.40,  billingEff: 68.5, atcLoss: 31.5, dtrCount: 15 },
  { id: 'fdr-hji-03', substationId: 'hojai-1', name: 'FDR-HJI-03', energyInput: 9.6,  energyBilled: 7.03,  billingEff: 73.2, atcLoss: 26.8, dtrCount: 15 },
  { id: 'fdr-hji-04', substationId: 'hojai-1', name: 'FDR-HJI-04', energyInput: 8.2,  energyBilled: 6.39,  billingEff: 77.9, atcLoss: 22.1, dtrCount: 15 },
  { id: 'fdr-hji-05', substationId: 'hojai-1', name: 'FDR-HJI-05', energyInput: 7.1,  energyBilled: 5.86,  billingEff: 82.5, atcLoss: 17.4, dtrCount: 15 },
  { id: 'fdr-hji-06', substationId: 'hojai-1', name: 'FDR-HJI-06', energyInput: 5.9,  energyBilled: 5.17,  billingEff: 87.6, atcLoss: 12.3, dtrCount: 15 },
  { id: 'fdr-hji-07', substationId: 'hojai-1', name: 'FDR-HJI-07', energyInput: 4.2,  energyBilled: 3.86,  billingEff: 91.9, atcLoss: 8.1,  dtrCount: 15 },
];

export const feedersBySubstation: Record<string, FeederData[]> = {
  'hojai-1': hojai1Feeders,
};

export const kpiBySubstation: Record<string, KPIData> = {
  'hojai-1': hojai1KPI,
};
