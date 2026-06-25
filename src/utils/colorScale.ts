// State/Circle/ESD/SS/Feeder level: 4-band thresholds
export function getStateColor(atcLoss: number): string {
  if (atcLoss < 10) return '#4caf50';
  if (atcLoss < 13.5) return '#ff9800';
  if (atcLoss < 20) return '#e64a19';
  return '#b71c1c';
}

// DTR geo-map level: wider bands
export function getDTRColor(atcLoss: number): string {
  if (atcLoss < 10) return '#4caf50';
  if (atcLoss < 20) return '#ff9800';
  if (atcLoss < 30) return '#e64a19';
  return '#b71c1c';
}

export const STATE_LEGEND = [
  { label: '<10% AT&C', color: '#4caf50' },
  { label: '10–13.5%', color: '#ff9800' },
  { label: '13.5–20%', color: '#e64a19' },
  { label: '>20%', color: '#b71c1c' },
];

export const DTR_LEGEND = [
  { label: '<10%', color: '#4caf50' },
  { label: '10–20%', color: '#ff9800' },
  { label: '20–30%', color: '#e64a19' },
  { label: '>30%', color: '#b71c1c' },
];
