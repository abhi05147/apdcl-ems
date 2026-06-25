import { useParams } from 'react-router-dom';
import Header from '../components/layout/Header';
import Breadcrumb from '../components/layout/Breadcrumb';
import KPICards from '../components/layout/KPICards';
import SankeyChart from '../components/charts/SankeyChart';
import { kpiByESD } from '../data/dummy/substations';
import { substationsByESD } from '../data/dummy/substations';
import { nagaonESDs } from '../data/dummy/esds';
import { circles } from '../data/dummy/state';

export default function ESDPage() {
  const { circleId, esdId } = useParams<{ circleId: string; esdId: string }>();
  const circle = circles.find(c => c.id === circleId);
  const esd = nagaonESDs.find((e) => e.id === esdId);
  const kpi = kpiByESD[esdId!] ?? { energyInput: 0, energyBilled: 0, billingEff: 0, atcLoss: 0 };
  const substations = substationsByESD[esdId!] ?? [];

  const tdLoss = kpi.energyInput - substations.reduce((s, ss) => s + ss.energyBilled, 0);
  const navigateBase = `/circle/${circleId}/esd/${esdId}/ss`;

  return (
    <div className="flex flex-col h-screen bg-[#f0ede8]">
      <Header context="Assam State" />
      <Breadcrumb
        crumbs={[
          { label: 'Circles', to: '/' },
          { label: `${circle?.name ?? circleId} Circle`, to: `/circle/${circleId}` },
        ]}
        activeLabel={`${esd?.name ?? esdId} ESD`}
        subLabel="Substation energy flow"
      />
      <KPICards data={kpi} inputLabel="ESD INPUT" billedLabel="ESD BILLED" />
      <div className="flex-1 m-3 bg-white rounded-lg border border-gray-200 overflow-hidden flex flex-col" style={{ minHeight: 0 }}>
        <div className="flex-shrink-0 flex items-center justify-between px-4 pt-3 pb-1 border-b border-gray-50">
          <span className="text-xs font-semibold uppercase tracking-wide text-gray-600">
            ENERGY FLOW — {(esd?.name ?? esdId ?? '').toUpperCase()} ESD → SUBSTATIONS (MU)
          </span>
          <span className="text-[10px] text-gray-400">Click S/S block → Feeder view</span>
        </div>
        <div className="flex-1 overflow-hidden" style={{ minHeight: 0 }}>
          <SankeyChart
            esdName={esd?.name ?? esdId ?? ''}
            esdInput={kpi.energyInput}
            tdLoss={Math.max(0, tdLoss)}
            substations={substations}
            navigateBase={navigateBase}
          />
        </div>
      </div>
    </div>
  );
}
