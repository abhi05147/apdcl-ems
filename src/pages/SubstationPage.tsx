import { useParams } from 'react-router-dom';
import Header from '../components/layout/Header';
import Breadcrumb from '../components/layout/Breadcrumb';
import KPICards from '../components/layout/KPICards';
import FeederBarChart from '../components/charts/FeederBarChart';
import { kpiBySubstation } from '../data/dummy/feeders';
import { feedersBySubstation, hojai1Feeders } from '../data/dummy/feeders';
import { circles } from '../data/dummy/state';
import { nagaonESDs } from '../data/dummy/esds';
import { hojaiSubstations } from '../data/dummy/substations';

export default function SubstationPage() {
  const { circleId, esdId, substationId } = useParams<{ circleId: string; esdId: string; substationId: string }>();
  const circle = circles.find(c => c.id === circleId);
  const esd = nagaonESDs.find(e => e.id === esdId);
  const ss = hojaiSubstations.find(s => s.id === substationId);
  const kpi = kpiBySubstation[substationId!] ?? { energyInput: 0, energyBilled: 0, billingEff: 0, atcLoss: 0 };
  const feeders = feedersBySubstation[substationId!] ?? hojai1Feeders;

  const navigateBase = `/circle/${circleId}/esd/${esdId}/ss/${substationId}/feeder`;

  return (
    <div className="flex flex-col h-screen bg-[#f0ede8]">
      <Header context="Assam State" />
      <Breadcrumb
        crumbs={[
          { label: 'Circles', to: '/' },
          { label: `${circle?.name ?? circleId} Circle`, to: `/circle/${circleId}` },
          { label: `${esd?.name ?? esdId} ESD`, to: `/circle/${circleId}/esd/${esdId}` },
        ]}
        activeLabel={ss?.name ?? substationId ?? ''}
        subLabel={`${feeders.length} feeders · highest loss on top`}
      />
      <KPICards data={kpi} inputLabel="S/S INPUT" billedLabel="S/S BILLED" />
      <div className="flex-1 m-3 bg-white rounded-lg border border-gray-200 overflow-hidden" style={{ minHeight: 0 }}>
        <div className="flex items-center justify-between px-4 pt-3 pb-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-gray-600">
            FEEDER PERFORMANCE — RANKED BY AT&C LOSS
          </span>
          <span className="text-[10px] text-gray-400">Click feeder → DTR geo-map</span>
        </div>
        <div style={{ height: 'calc(100% - 36px)', overflowY: 'auto' }}>
          <FeederBarChart feeders={feeders} navigateBase={navigateBase} />
        </div>
      </div>
    </div>
  );
}
