import { useParams } from 'react-router-dom';
import Header from '../components/layout/Header';
import Breadcrumb from '../components/layout/Breadcrumb';
import KPICards from '../components/layout/KPICards';
import BubbleChart from '../components/charts/BubbleChart';
import { esdsByCircle, kpiByCircle, nagaonESDs } from '../data/dummy/esds';
import { circles } from '../data/dummy/state';

export default function CirclePage() {
  const { circleId } = useParams<{ circleId: string }>();
  const circle = circles.find(c => c.id === circleId);
  const kpi = kpiByCircle[circleId!] ?? { energyInput: 0, energyBilled: 0, billingEff: 0, collectionEff: 0, atcLoss: 0 };
  const esds = esdsByCircle[circleId!] ?? nagaonESDs;

  const nodes = esds.map(e => ({
    id: e.id,
    name: e.name,
    atcLoss: e.atcLoss,
    energyInput: e.energyInput,
    navigateTo: `/circle/${circleId}/esd/${e.id}`,
  }));

  return (
    <div className="flex flex-col h-screen bg-[#f0ede8]">
      <Header context="Assam State" />
      <Breadcrumb crumbs={[{ label: 'Circles', to: '/' }]} activeLabel={`${circle?.name ?? circleId} Circle`} subLabel="ESD performance" />
      <KPICards data={kpi} inputLabel="ENERGY INPUT" billedLabel="ENERGY BILLED" atcUnit="" />
      <div className="flex-1 m-3 bg-white rounded-lg border border-gray-200 overflow-hidden" style={{ minHeight: 0 }}>
        <BubbleChart
          nodes={nodes}
          avgAtcLoss={kpi.atcLoss}
          avgEnergyInput={kpi.energyInput / esds.length}
          title={`ESD QUADRANT — ${(circle?.name ?? circleId ?? '').toUpperCase()} CIRCLE`}
          subtitle={`${esds.length} ESDs`}
          xLabel="AT&C Loss %"
          yLabel="Energy Input (MU)"
        />
      </div>
    </div>
  );
}
