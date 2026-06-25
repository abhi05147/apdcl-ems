import type { KPIData } from '../../types';

interface Props {
  data: KPIData;
  inputLabel?: string;
  billedLabel?: string;
  atcUnit?: string;
}

function fmt(n: number, decimals = 0) {
  return n.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

export default function KPICards({ data, inputLabel = 'TOTAL ENERGY INPUT', billedLabel = 'ENERGY BILLED', atcUnit }: Props) {
  const cards = [
    {
      label: inputLabel,
      value: fmt(data.energyInput, data.energyInput < 100 ? 1 : 0),
      unit: 'MU',
      color: 'text-blue-600',
      border: '',
    },
    {
      label: billedLabel,
      value: fmt(data.energyBilled, data.energyBilled < 100 ? 2 : 0),
      unit: 'MU',
      color: 'text-gray-900',
      border: '',
    },
    {
      label: 'BILLING EFFICIENCY',
      value: `${fmt(data.billingEff, 1)}%`,
      unit: 'weighted avg',
      color: 'text-yellow-600',
      border: 'border-l-2 border-yellow-400',
    },
    ...(data.collectionEff !== undefined ? [{
      label: 'COLLECTION EFFICIENCY',
      value: `${fmt(data.collectionEff, 1)}%`,
      unit: 'weighted avg',
      color: 'text-green-700',
      border: '',
    }] : []),
    {
      label: 'AT&C LOSS',
      value: `${fmt(data.atcLoss, 1)}%`,
      unit: atcUnit ?? (data.collectionEff !== undefined ? 'across all circles' : ''),
      color: 'text-red-600',
      border: 'border-l-2 border-red-500',
    },
  ];

  return (
    <div className="grid gap-px bg-gray-200" style={{ gridTemplateColumns: `repeat(${cards.length}, 1fr)` }}>
      {cards.map((c, i) => (
        <div key={i} className={`bg-white px-5 py-4 ${c.border}`}>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-1">{c.label}</p>
          <p className={`text-2xl font-bold leading-none ${c.color}`}>{c.value}</p>
          {c.unit && <p className="text-[11px] text-gray-400 mt-0.5">{c.unit}</p>}
        </div>
      ))}
    </div>
  );
}
