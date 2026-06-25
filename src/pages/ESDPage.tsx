import { useParams } from 'react-router-dom';
import Header from '../components/layout/Header';
import Breadcrumb from '../components/layout/Breadcrumb';
import KPICards from '../components/layout/KPICards';
import { kpiByESD } from '../data/dummy/substations';
import { nagaonESDs } from '../data/dummy/esds';
import { circles } from '../data/dummy/state';

export default function ESDPage() {
  const { circleId, esdId } = useParams<{ circleId: string; esdId: string }>();
  const circle = circles.find(c => c.id === circleId);
  const esd = nagaonESDs.find((e) => e.id === esdId);
  const kpi = kpiByESD[esdId!] ?? { energyInput: 0, energyBilled: 0, billingEff: 0, atcLoss: 0 };

  return (
    <div className="flex flex-col min-h-screen bg-[#f0ede8]">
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
      <div className="flex-1 p-4">
        <div className="bg-white rounded-lg border border-gray-200 h-full flex items-center justify-center text-gray-400 text-sm">
          Sankey Chart — coming in Chunk 6
        </div>
      </div>
    </div>
  );
}
