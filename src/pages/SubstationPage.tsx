import { useParams } from 'react-router-dom';
import Header from '../components/layout/Header';
import Breadcrumb from '../components/layout/Breadcrumb';
import KPICards from '../components/layout/KPICards';
import { kpiBySubstation } from '../data/dummy/feeders';
import { circles } from '../data/dummy/state';
import { nagaonESDs } from '../data/dummy/esds';
import { hojaiSubstations } from '../data/dummy/substations';

export default function SubstationPage() {
  const { circleId, esdId, substationId } = useParams<{ circleId: string; esdId: string; substationId: string }>();
  const circle = circles.find(c => c.id === circleId);
  const esd = nagaonESDs.find(e => e.id === esdId);
  const ss = hojaiSubstations.find(s => s.id === substationId);
  const kpi = kpiBySubstation[substationId!] ?? { energyInput: 0, energyBilled: 0, billingEff: 0, atcLoss: 0 };

  return (
    <div className="flex flex-col min-h-screen bg-[#f0ede8]">
      <Header context="Assam State" />
      <Breadcrumb
        crumbs={[
          { label: 'Circles', to: '/' },
          { label: `${circle?.name ?? circleId} Circle`, to: `/circle/${circleId}` },
          { label: `${esd?.name ?? esdId} ESD`, to: `/circle/${circleId}/esd/${esdId}` },
        ]}
        activeLabel={ss?.name ?? substationId ?? ''}
        subLabel="Feeder performance"
      />
      <KPICards data={kpi} inputLabel="S/S INPUT" billedLabel="S/S BILLED" />
      <div className="flex-1 p-4">
        <div className="bg-white rounded-lg border border-gray-200 h-full flex items-center justify-center text-gray-400 text-sm">
          Feeder Bar Chart — coming in Chunk 7
        </div>
      </div>
    </div>
  );
}
