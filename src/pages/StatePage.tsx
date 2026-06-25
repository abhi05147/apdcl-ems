import Header from '../components/layout/Header';
import KPICards from '../components/layout/KPICards';
import { stateKPI } from '../data/dummy/state';

export default function StatePage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#f0ede8]">
      <Header context="Assam State" />
      <KPICards data={stateKPI} />
      <div className="flex-1 p-4">
        <div className="bg-white rounded-lg border border-gray-200 h-full flex items-center justify-center text-gray-400 text-sm">
          Circle Performance Quadrant — coming in Chunk 4
        </div>
      </div>
    </div>
  );
}
