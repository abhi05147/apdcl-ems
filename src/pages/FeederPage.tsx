import { useParams } from 'react-router-dom';
import Header from '../components/layout/Header';
import Breadcrumb from '../components/layout/Breadcrumb';
import KPICards from '../components/layout/KPICards';
import DTRGeoMap from '../components/charts/DTRGeoMap';
import { kpiByFeeder, dtrsByFeeder, fdrHji01DTRs } from '../data/dummy/dtrs';
import { circles } from '../data/dummy/state';
import { nagaonESDs } from '../data/dummy/esds';
import { hojaiSubstations } from '../data/dummy/substations';
import { getDTRColor } from '../utils/colorScale';

export default function FeederPage() {
  const { circleId, esdId, substationId, feederId } = useParams<{ circleId: string; esdId: string; substationId: string; feederId: string }>();
  const circle = circles.find(c => c.id === circleId);
  const esd = nagaonESDs.find(e => e.id === esdId);
  const ss = hojaiSubstations.find(s => s.id === substationId);
  const kpi = kpiByFeeder[feederId!] ?? { energyInput: 0, energyBilled: 0, billingEff: 0, atcLoss: 0 };
  const dtrs = dtrsByFeeder[feederId!] ?? fdrHji01DTRs;

  const navigateBase = `/circle/${circleId}/esd/${esdId}/ss/${substationId}/feeder/${feederId}/dtr`;

  return (
    <div className="flex flex-col h-screen bg-[#f0ede8]">
      <Header context="Assam State" />
      <Breadcrumb
        crumbs={[
          { label: 'Circles', to: '/' },
          { label: `${circle?.name ?? circleId} Circle`, to: `/circle/${circleId}` },
          { label: `${esd?.name ?? esdId} ESD`, to: `/circle/${circleId}/esd/${esdId}` },
          { label: ss?.name ?? substationId ?? '', to: `/circle/${circleId}/esd/${esdId}/ss/${substationId}` },
        ]}
        activeLabel={feederId?.toUpperCase() ?? ''}
        subLabel={`${dtrs.length} DTRs · geo-heatmap`}
      />
      <KPICards data={kpi} inputLabel="FEEDER INPUT" billedLabel="FEEDER BILLED" />

      {/* Split layout: map + DTR list */}
      <div className="flex-1 m-3 flex gap-3 overflow-hidden" style={{ minHeight: 0 }}>
        {/* Map panel */}
        <div className="flex-1 bg-white rounded-lg border border-gray-200 overflow-hidden flex flex-col">
          <div className="flex items-center justify-between px-4 pt-2.5 pb-1.5 border-b border-gray-100">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-gray-600">
              DTR LOCATIONS — BUBBLE SIZE = CONSUMER COUNT · COLOUR = AT&C LOSS
            </span>
            <span className="text-[10px] text-gray-400">Click DTR → consumer list</span>
          </div>
          <div className="flex-1" style={{ minHeight: 0 }}>
            <DTRGeoMap dtrs={dtrs} navigateBase={navigateBase} />
          </div>
        </div>

        {/* DTR list panel */}
        <div className="w-56 bg-white rounded-lg border border-gray-200 overflow-hidden flex flex-col">
          <div className="px-3 py-2 border-b border-gray-100">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-gray-600">DTR LIST</span>
          </div>
          <div className="flex px-3 py-1 bg-gray-50 border-b border-gray-100 text-[10px] font-semibold uppercase tracking-wide text-gray-400">
            <span className="flex-1">DTR CODE</span>
            <span className="w-14 text-right">AT&C%</span>
            <span className="w-10 text-right">CONS.</span>
          </div>
          <div className="flex-1 overflow-y-auto">
            {[...dtrs].sort((a, b) => b.atcLoss - a.atcLoss).map(dtr => (
              <div
                key={dtr.id}
                className="flex items-center px-3 py-1.5 border-b border-gray-50 hover:bg-blue-50 cursor-pointer"
                onClick={() => window.location.href = `${navigateBase}/${dtr.id}`}
              >
                <span className="flex-1 text-[11px] font-medium text-blue-600">{dtr.code}</span>
                <span
                  className="w-14 text-right text-[11px] font-bold px-1.5 py-0.5 rounded text-white"
                  style={{ background: getDTRColor(dtr.atcLoss) }}
                >
                  {dtr.atcLoss.toFixed(1)}%
                </span>
                <span className="w-10 text-right text-[11px] text-gray-500">{dtr.consumerCount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
