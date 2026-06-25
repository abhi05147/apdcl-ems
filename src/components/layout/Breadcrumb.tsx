import { Link } from 'react-router-dom';

export interface Crumb {
  label: string;
  to?: string;
}

interface Props {
  crumbs: Crumb[];
  activeLabel: string;
  subLabel?: string;
}

export default function Breadcrumb({ crumbs, activeLabel, subLabel }: Props) {
  return (
    <div className="flex items-center gap-1.5 px-4 py-2 text-xs text-gray-500 bg-white border-b border-gray-100">
      {crumbs.map((c, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {c.to ? (
            <Link to={c.to} className="hover:text-blue-600 hover:underline">
              ← {c.label}
            </Link>
          ) : (
            <span>{c.label}</span>
          )}
          <span className="text-gray-300">|</span>
        </span>
      ))}
      <span className="px-2 py-0.5 bg-blue-600 text-white rounded-full font-medium text-[11px]">
        {activeLabel}
      </span>
      {subLabel && <span className="text-gray-400 ml-1">· {subLabel}</span>}
    </div>
  );
}
