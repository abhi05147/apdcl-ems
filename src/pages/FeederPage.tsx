import { useParams } from 'react-router-dom';
import Header from '../components/layout/Header';
import Breadcrumb from '../components/layout/Breadcrumb';
import KPICards from '../components/layout/KPICards';
import { kpiByFeeder } from '../data/dummy/dtrs';
import { circles } from '../data/dummy/state';
import { nagaonESDs } from '../data/dummy/esds';
import { hojaiSubstations } from '../data/dummy/substations';

export default function FeederPage() {
  const { circleId, esdId, substationId, feederId } = useParams<{ circleId: string; esdId: string; substationId: string; feederId: string }>();
  const circle = circles.find(c => c.id === circleId);
  const esd = nagaonESDs.find(e => e.id === esdId);
  const ss = hojaiSubstations.find(s => s.id === substationId);
  const kpi = kpiByFeeder[feederId!] ?? { energyInput: 0, energyBilled: 0, billingEff: 0, atcLoss: 0 };

  return (
    <div className="flex flex-col min-h-screen bg-[#f0ede8]">
      <Header context="Assam State" />
      <Breadcrumb
        crumbs={[
          { label: 'Circles', to: '/' },
          { label: `${circle?.name ?? circleId} Circle`, to: `/circle/${circleId}` },
          { label: `${esd?.name ?? esdId} ESD`, to: `/circle/${circleId}/esd/${esdId}` },
          { label: ss?.name ?? substationId ?? '', to: `/circle/${circleId}/esd/${esdId}/ss/${substationId}` },
        ]}
        activeLabel={feederId?.toUpperCase() ?? ''}
        subLabel="DTR geo-heatmap"
      />
      <KPICards data={kpi} inputLabel="FEEDER INPUT" billedLabel="FEEDER BILLED" />
      <div className="flex-1 p-4">
        <div className="bg-white rounded-lg border border-gray-200 h-full flex items-center justify-center text-gray-400 text-sm">
          DTR Geo-Map — coming in Chunk 8
        </div>
      </div>
    </div>
  );
}
