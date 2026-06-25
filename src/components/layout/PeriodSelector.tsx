import { useState, useRef, useEffect } from 'react';

const PERIODS = ['Last Month', 'Last Quarter', 'This FY'];
const YEARS = ['FY 2024–25', 'FY 2023–24', 'FY 2022–23'];

interface Props {
  period: string;
  year: string;
  onChange: (period: string, year: string) => void;
}

export default function PeriodSelector({ period, year, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const [selPeriod, setSelPeriod] = useState(period);
  const [selYear, setSelYear] = useState(year);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  function apply() {
    onChange(selPeriod, selYear);
    setOpen(false);
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-300 bg-white text-xs font-medium text-gray-700 hover:bg-gray-50 shadow-sm"
      >
        <span>{period}</span>
        <span className="text-gray-400">·</span>
        <span>{year}</span>
        <svg className="w-3 h-3 text-gray-400 ml-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 top-9 z-50 bg-white border border-gray-200 rounded-lg shadow-lg p-3 w-52">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400 mb-1.5">Period</p>
          {PERIODS.map(p => (
            <button
              key={p}
              onClick={() => setSelPeriod(p)}
              className={`block w-full text-left px-2 py-1 text-xs rounded hover:bg-gray-50 ${selPeriod === p ? 'font-semibold text-blue-600' : 'text-gray-700'}`}
            >
              {p}
            </button>
          ))}
          <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400 mb-1.5 mt-3">Financial Year</p>
          {YEARS.map(y => (
            <button
              key={y}
              onClick={() => setSelYear(y)}
              className={`block w-full text-left px-2 py-1 text-xs rounded hover:bg-gray-50 ${selYear === y ? 'font-semibold text-blue-600' : 'text-gray-700'}`}
            >
              {y}
            </button>
          ))}
          <button
            onClick={apply}
            className="mt-3 w-full py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700"
          >
            Apply
          </button>
        </div>
      )}
    </div>
  );
}
