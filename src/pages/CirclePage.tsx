import { useParams } from 'react-router-dom';
import Header from '../components/layout/Header';
import Breadcrumb from '../components/layout/Breadcrumb';
import KPICards from '../components/layout/KPICards';
import { kpiByCircle } from '../data/dummy/esds';
import { circles } from '../data/dummy/state';

export default function CirclePage() {
  const { circleId } = useParams<{ circleId: string }>();
  const circle = circles.find(c => c.id === circleId);
  const kpi = kpiByCircle[circleId!] ?? { energyInput: 0, energyBilled: 0, billingEff: 0, collectionEff: 0, atcLoss: 0 };

  return (
    <div className="flex flex-col min-h-screen bg-[#f0ede8]">
      <Header context="Assam State" />
      <Breadcrumb crumbs={[{ label: 'Circles', to: '/' }]} activeLabel={`${circle?.name ?? circleId} Circle`} subLabel="ESD performance" />
      <KPICards data={kpi} inputLabel="ENERGY INPUT" billedLabel="ENERGY BILLED" />
      <div className="flex-1 p-4">
        <div className="bg-white rounded-lg border border-gray-200 h-full flex items-center justify-center text-gray-400 text-sm">
          ESD Quadrant — coming in Chunk 5
        </div>
      </div>
    </div>
  );
}
