import { useParams } from 'react-router-dom';
import Header from '../components/layout/Header';
import Breadcrumb from '../components/layout/Breadcrumb';
import KPICards from '../components/layout/KPICards';
import { fdrHji01DTRs } from '../data/dummy/dtrs';
import { circles } from '../data/dummy/state';
import { nagaonESDs } from '../data/dummy/esds';
import { hojaiSubstations } from '../data/dummy/substations';

export default function DTRPage() {
  const { circleId, esdId, substationId, feederId, dtrId } = useParams<{ circleId: string; esdId: string; substationId: string; feederId: string; dtrId: string }>();
  const circle = circles.find(c => c.id === circleId);
  const esd = nagaonESDs.find(e => e.id === esdId);
  const ss = hojaiSubstations.find(s => s.id === substationId);
  const dtr = fdrHji01DTRs.find(d => d.id === dtrId);
  const kpi = { energyInput: 0.83, energyBilled: 0.51, billingEff: 61.4, atcLoss: dtr?.atcLoss ?? 0 };

  return (
    <div className="flex flex-col min-h-screen bg-[#f0ede8]">
      <Header context="Assam State" />
      <Breadcrumb
        crumbs={[
          { label: 'Circles', to: '/' },
          { label: `${circle?.name ?? circleId} Circle`, to: `/circle/${circleId}` },
          { label: `${esd?.name ?? esdId} ESD`, to: `/circle/${circleId}/esd/${esdId}` },
          { label: ss?.name ?? substationId ?? '', to: `/circle/${circleId}/esd/${esdId}/ss/${substationId}` },
          { label: feederId?.toUpperCase() ?? '', to: `/circle/${circleId}/esd/${esdId}/ss/${substationId}/feeder/${feederId}` },
        ]}
        activeLabel={dtr?.code ?? dtrId ?? ''}
        subLabel="consumers"
      />
      <KPICards data={kpi} inputLabel="DTR INPUT" billedLabel="DTR BILLED" />
      <div className="flex-1 p-4">
        <div className="bg-white rounded-lg border border-gray-200 h-full flex items-center justify-center text-gray-400 text-sm">
          Consumer Table — coming in Chunk 9
        </div>
      </div>
    </div>
  );
}
