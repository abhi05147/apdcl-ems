export interface KPIData {
  energyInput: number;
  energyBilled: number;
  billingEff: number;
  collectionEff?: number;
  atcLoss: number;
}

export interface CircleData {
  id: string;
  name: string;
  energyInput: number;
  energyBilled: number;
  billingEff: number;
  collectionEff: number;
  atcLoss: number;
}

export interface ESDData {
  id: string;
  circleId: string;
  name: string;
  energyInput: number;
  energyBilled: number;
  billingEff: number;
  collectionEff: number;
  atcLoss: number;
}

export interface SubstationData {
  id: string;
  esdId: string;
  name: string;
  energyInput: number;
  energyBilled: number;
  billingEff: number;
  atcLoss: number;
}

export interface FeederData {
  id: string;
  substationId: string;
  name: string;
  energyInput: number;
  energyBilled: number;
  billingEff: number;
  atcLoss: number;
  dtrCount: number;
}

export interface DTRData {
  id: string;
  feederId: string;
  code: string;
  atcLoss: number;
  consumerCount: number;
  lat: number;
  lng: number;
}

export interface ConsumerData {
  id: string;
  dtrId: string;
  name: string;
  consumerNo: string;
  category: string;
  loadKW: number;
  status: 'active' | 'inactive' | 'disconnected' | 'defaulter';
  pendingBalance: number;
  lastRecharged: string;
  lastAmount: number;
}
