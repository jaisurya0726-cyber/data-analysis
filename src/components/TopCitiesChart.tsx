/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SaleRecord } from '../types/dashboard';
import { formatINR } from '../utils/formatters';

interface TopCitiesChartProps {
  data: SaleRecord[];
}

export function TopCitiesChart({ data }: TopCitiesChartProps) {
  const cityMap: { [key: string]: { city: string; state: string; sales: number; profit: number; orders: number } } = {};

  data.forEach((row) => {
    const c = row.city || 'Unknown';
    if (!cityMap[c]) {
      cityMap[c] = { city: c, state: row.state, sales: 0, profit: 0, orders: 0 };
    }
    cityMap[c].sales += row.sales_inr;
    cityMap[c].profit += row.profit_inr;
    cityMap[c].orders += 1;
  });

  const sortedCities = Object.values(cityMap).sort((a, b) => b.profit - a.profit);
  const top10 = sortedCities.slice(0, 8);

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 flex flex-col h-[380px]">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-slate-950">Top Cities by Profit</h2>
          <p className="text-xs text-slate-500">Highlighting locations generating highest net earnings</p>
        </div>
        <span className="text-xs font-semibold px-2 py-0.5 bg-slate-100 text-slate-600 rounded">
          Top {top10.length} Cities
        </span>
      </div>

      <div className="flex-1 overflow-y-auto pr-1">
        {top10.length === 0 ? (
          <div className="h-full flex items-center justify-center text-xs text-slate-400">
            No data available for current filter selection.
          </div>
        ) : (
          <div className="space-y-2.5">
            {top10.map((item, index) => {
              const isProfitPositive = item.profit >= 0;
              return (
                <div
                  key={item.city}
                  className="flex items-center justify-between p-2.5 bg-slate-50 hover:bg-slate-100/80 rounded-lg border border-slate-100 transition text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-5 h-5 flex items-center justify-center rounded-full bg-slate-200 text-slate-700 font-bold text-[10px]">
                      {index + 1}
                    </span>
                    <div>
                      <div className="font-semibold text-slate-900">{item.city}</div>
                      <div className="text-[11px] text-slate-500">{item.state}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`font-bold ${isProfitPositive ? 'text-emerald-700' : 'text-rose-700'}`}>
                      {formatINR(item.profit)}
                    </div>
                    <div className="text-[11px] text-slate-500">Sales: {formatINR(item.sales)}</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
