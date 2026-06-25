import Header from '../components/layout/Header';
import KPICards from '../components/layout/KPICards';
import BubbleChart from '../components/charts/BubbleChart';
import { stateKPI, circles } from '../data/dummy/state';

export default function StatePage() {
  const nodes = circles.map(c => ({
    id: c.id,
    name: c.name,
    atcLoss: c.atcLoss,
    energyInput: c.energyInput,
    navigateTo: `/circle/${c.id}`,
  }));

  const avgAtcLoss = stateKPI.atcLoss;
  const avgEnergy = stateKPI.energyInput / circles.length;

  return (
    <div className="flex flex-col h-screen bg-[#f0ede8]">
      <Header context="Assam State" />
      <KPICards data={stateKPI} />
      <div className="flex-1 m-3 bg-white rounded-lg border border-gray-200 overflow-hidden" style={{ minHeight: 0 }}>
        <BubbleChart
          nodes={nodes}
          avgAtcLoss={avgAtcLoss}
          avgEnergyInput={avgEnergy}
          title="CIRCLE PERFORMANCE QUADRANT"
          subtitle={`${circles.length} circles`}
        />
      </div>
    </div>
  );
}
