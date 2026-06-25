import type { ConsumerData } from '../../types';

interface Props {
  consumers: ConsumerData[];
}

const STATUS_STYLE: Record<ConsumerData['status'], string> = {
  active:       'bg-green-100 text-green-700',
  inactive:     'bg-gray-100 text-gray-500',
  disconnected: 'bg-red-100 text-red-600',
  defaulter:    'bg-orange-100 text-orange-700',
};

export default function ConsumerTable({ consumers }: Props) {
  const summary = {
    total:        consumers.length,
    active:       consumers.filter(c => c.status === 'active').length,
    inactive:     consumers.filter(c => c.status === 'inactive').length,
    disconnected: consumers.filter(c => c.status === 'disconnected').length,
    defaulters:   consumers.filter(c => c.status === 'defaulter').length,
  };

  return (
    <div className="flex flex-col h-full">
      {/* Summary stats */}
      <div className="flex gap-6 px-4 py-2 border-b border-gray-100 bg-gray-50">
        {[
          { label: 'Total', value: summary.total, color: 'text-gray-700' },
          { label: 'Active', value: summary.active, color: 'text-green-600' },
          { label: 'Inactive', value: summary.inactive, color: 'text-gray-500' },
          { label: 'Disconnected', value: summary.disconnected, color: 'text-red-600' },
          { label: 'Defaulters', value: summary.defaulters, color: 'text-orange-600' },
        ].map(s => (
          <div key={s.label} className="text-center">
            <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-[10px] text-gray-400">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto">
        <table className="w-full text-xs border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 sticky top-0">
              {['CONSUMER NO', 'NAME', 'CATEGORY', 'LOAD kW', 'STATUS', 'PENDING BAL ₹', 'LAST RECHARGED', 'AMOUNT ₹'].map(h => (
                <th key={h} className="px-3 py-2 text-left font-semibold uppercase tracking-wide text-gray-400 text-[10px] whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {consumers.map(c => (
              <tr key={c.id} className="border-b border-gray-50 hover:bg-blue-50">
                <td className="px-3 py-2 font-medium text-blue-600 whitespace-nowrap">{c.consumerNo}</td>
                <td className="px-3 py-2 text-gray-700 whitespace-nowrap">{c.name}</td>
                <td className="px-3 py-2 text-gray-500">{c.category}</td>
                <td className="px-3 py-2 text-gray-700">{c.loadKW}</td>
                <td className="px-3 py-2">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium capitalize ${STATUS_STYLE[c.status]}`}>
                    {c.status}
                  </span>
                </td>
                <td className="px-3 py-2 text-right">
                  {c.pendingBalance > 0
                    ? <span className="text-red-600 font-medium">₹{c.pendingBalance.toLocaleString('en-IN')}</span>
                    : <span className="text-gray-300">—</span>}
                </td>
                <td className="px-3 py-2 text-gray-500 whitespace-nowrap">{c.lastRecharged}</td>
                <td className="px-3 py-2 text-right text-gray-700">₹{c.lastAmount.toLocaleString('en-IN')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
