import { useState } from 'react';
import PeriodSelector from './PeriodSelector';

interface Props {
  context?: string;
}

export default function Header({ context }: Props) {
  const [period, setPeriod] = useState('Last Month');
  const [year, setYear] = useState('FY 2024–25');

  return (
    <header className="flex items-center justify-between px-4 py-2.5 bg-white border-b border-gray-200">
      <div className="flex items-center gap-2">
        <span className="text-sm font-bold text-blue-700 tracking-tight">APDCL</span>
        <span className="text-sm font-semibold text-gray-800">Energy Management System</span>
        {context && (
          <>
            <span className="text-gray-300">·</span>
            <span className="text-sm text-gray-500">{context}</span>
          </>
        )}
      </div>
      <PeriodSelector
        period={period}
        year={year}
        onChange={(p, y) => { setPeriod(p); setYear(y); }}
      />
    </header>
  );
}
