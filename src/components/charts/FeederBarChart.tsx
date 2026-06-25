import { useNavigate } from 'react-router-dom';
import { getStateColor } from '../../utils/colorScale';
import type { FeederData } from '../../types';

interface Props {
  feeders: FeederData[];
  navigateBase: string;
}

export default function FeederBarChart({ feeders, navigateBase }: Props) {
  const navigate = useNavigate();
  const sorted = [...feeders].sort((a, b) => b.atcLoss - a.atcLoss);
  const maxLoss = sorted[0]?.atcLoss ?? 100;

  return (
    <div className="flex flex-col h-full overflow-auto">
      {/* Table header */}
      <div className="grid items-center px-4 py-2 bg-gray-50 border-b border-gray-200 text-[10px] font-semibold uppercase tracking-widest text-gray-400 sticky top-0"
        style={{ gridTemplateColumns: '130px 1fr 80px 80px 60px 70px' }}>
        <span>FEEDER</span>
        <span>AT&C LOSS (BAR)</span>
        <span className="text-right">INPUT MU</span>
        <span className="text-right">BILLED MU</span>
        <span className="text-right">DTRS</span>
        <span className="text-right">AT&C%</span>
      </div>

      {sorted.map((f) => {
        const color = getStateColor(f.atcLoss);
        const barPct = (f.atcLoss / maxLoss) * 100;
        return (
          <div
            key={f.id}
            onClick={() => navigate(`${navigateBase}/${f.id}`)}
            className="grid items-center px-4 py-2.5 border-b border-gray-100 hover:bg-blue-50 cursor-pointer"
            style={{ gridTemplateColumns: '130px 1fr 80px 80px 60px 70px' }}
          >
            <span className="text-xs font-semibold text-blue-600">{f.name}</span>

            {/* Bar */}
            <div className="relative h-7 bg-gray-100 rounded overflow-hidden mx-2">
              <div
                className="absolute left-0 top-0 h-full rounded flex items-center pl-2"
                style={{ width: `${barPct}%`, background: color }}
              >
                <span className="text-[11px] font-bold text-white whitespace-nowrap">{f.atcLoss.toFixed(1)}%</span>
              </div>
            </div>

            <span className="text-xs text-right text-gray-700">{f.energyInput.toFixed(1)}</span>
            <span className="text-xs text-right text-gray-700">{f.energyBilled.toFixed(2)}</span>
            <span className="text-xs text-right text-gray-500">{f.dtrCount}</span>
            <span className="text-xs text-right font-semibold" style={{ color }}>{f.atcLoss.toFixed(1)}%</span>
          </div>
        );
      })}
    </div>
  );
}
