import { useState } from 'react';
import clsx from 'clsx';

type MultiplicationTableProps = {
  base: number;
};

export default function MultiplicationTable({ base }: MultiplicationTableProps) {
  const [highlighted, setHighlighted] = useState<number | null>(null);

  const rows = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-indigo-100">
      {/* Header */}
      <div className="bg-indigo-600 px-6 py-4 flex items-center gap-3">
        <span className="text-white text-2xl font-bold">{base}</span>
        <span className="text-indigo-200 text-xl">×</span>
        <span className="text-indigo-200 text-lg font-medium">1 … 12</span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-indigo-50">
              <th className="px-6 py-3 text-left text-xs font-semibold text-indigo-500 uppercase tracking-wider w-1/3">
                Multiplier
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-indigo-500 uppercase tracking-wider w-1/3">
                Expression
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-indigo-500 uppercase tracking-wider w-1/3">
                Result
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((multiplier) => {
              const result = base * multiplier;
              const isHighlighted = highlighted === multiplier;
              return (
                <tr
                  key={multiplier}
                  onMouseEnter={() => setHighlighted(multiplier)}
                  onMouseLeave={() => setHighlighted(null)}
                  className={clsx(
                    'transition-colors duration-150 cursor-default',
                    isHighlighted
                      ? 'bg-indigo-50'
                      : multiplier % 2 === 0
                      ? 'bg-gray-50'
                      : 'bg-white'
                  )}
                >
                  <td className="px-6 py-4">
                    <span
                      className={clsx(
                        'inline-flex items-center justify-center w-9 h-9 rounded-full text-sm font-bold transition-colors duration-150',
                        isHighlighted
                          ? 'bg-indigo-600 text-white'
                          : 'bg-indigo-100 text-indigo-700'
                      )}
                    >
                      {multiplier}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-gray-600 font-mono text-sm">
                      {base}
                      <span className="text-indigo-400 mx-1">×</span>
                      {multiplier}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={clsx(
                        'text-lg font-extrabold transition-colors duration-150',
                        isHighlighted ? 'text-indigo-600' : 'text-gray-800'
                      )}
                    >
                      {result}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="bg-indigo-50 px-6 py-3 border-t border-indigo-100 flex items-center justify-between">
        <span className="text-xs text-indigo-400">Hover a row to highlight</span>
        <span className="text-xs font-semibold text-indigo-500">
          Sum of all results:{' '}
          <span className="text-indigo-700">
            {rows.reduce((acc, m) => acc + base * m, 0)}
          </span>
        </span>
      </div>
    </div>
  );
}
