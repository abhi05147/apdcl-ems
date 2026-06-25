import type { DTRData, KPIData } from '../../types';

// FDR-HJI-01 — 15 DTRs with geo coordinates near Hojai, Assam
export const fdrHji01KPI: KPIData = {
  energyInput: 12.4,
  energyBilled: 7.66,
  billingEff: 61.8,
  atcLoss: 38.2,
};

export const fdrHji01DTRs: DTRData[] = [
  { id: 'dtr-hji-001', feederId: 'fdr-hji-01', code: 'DTR-HJI-001', atcLoss: 42.1, consumerCount: 32, lat: 26.0020, lng: 92.8500 },
  { id: 'dtr-hji-002', feederId: 'fdr-hji-01', code: 'DTR-HJI-002', atcLoss: 38.5, consumerCount: 28, lat: 26.0060, lng: 92.8600 },
  { id: 'dtr-hji-003', feederId: 'fdr-hji-01', code: 'DTR-HJI-003', atcLoss: 35.2, consumerCount: 25, lat: 26.0100, lng: 92.8680 },
  { id: 'dtr-hji-004', feederId: 'fdr-hji-01', code: 'DTR-HJI-004', atcLoss: 31.8, consumerCount: 30, lat: 26.0150, lng: 92.8760 },
  { id: 'dtr-hji-005', feederId: 'fdr-hji-01', code: 'DTR-HJI-005', atcLoss: 26.4, consumerCount: 22, lat: 26.0090, lng: 92.8840 },
  { id: 'dtr-hji-006', feederId: 'fdr-hji-01', code: 'DTR-HJI-006', atcLoss: 24.7, consumerCount: 18, lat: 26.0040, lng: 92.8920 },
  { id: 'dtr-hji-007', feederId: 'fdr-hji-01', code: 'DTR-HJI-007', atcLoss: 21.3, consumerCount: 27, lat: 26.0080, lng: 92.9000 },
  { id: 'dtr-hji-008', feederId: 'fdr-hji-01', code: 'DTR-HJI-008', atcLoss: 19.9, consumerCount: 24, lat: 26.0200, lng: 92.8740 },
  { id: 'dtr-hji-009', feederId: 'fdr-hji-01', code: 'DTR-HJI-009', atcLoss: 16.2, consumerCount: 20, lat: 25.9980, lng: 92.8960 },
  { id: 'dtr-hji-010', feederId: 'fdr-hji-01', code: 'DTR-HJI-010', atcLoss: 13.5, consumerCount: 15, lat: 25.9940, lng: 92.8820 },
  { id: 'dtr-hji-011', feederId: 'fdr-hji-01', code: 'DTR-HJI-011', atcLoss: 10.8, consumerCount: 19, lat: 26.0130, lng: 92.8660 },
  { id: 'dtr-hji-012', feederId: 'fdr-hji-01', code: 'DTR-HJI-012', atcLoss: 8.4,  consumerCount: 23, lat: 25.9970, lng: 92.8580 },
  { id: 'dtr-hji-013', feederId: 'fdr-hji-01', code: 'DTR-HJI-013', atcLoss: 6.1,  consumerCount: 16, lat: 25.9950, lng: 92.8520 },
  { id: 'dtr-hji-014', feederId: 'fdr-hji-01', code: 'DTR-HJI-014', atcLoss: 4.2,  consumerCount: 12, lat: 26.0050, lng: 92.9020 },
  { id: 'dtr-hji-015', feederId: 'fdr-hji-01', code: 'DTR-HJI-015', atcLoss: 2.8,  consumerCount: 8,  lat: 26.0170, lng: 92.8700 },
];

export const dtrsByFeeder: Record<string, DTRData[]> = {
  'fdr-hji-01': fdrHji01DTRs,
};

export const kpiByFeeder: Record<string, KPIData> = {
  'fdr-hji-01': fdrHji01KPI,
};
