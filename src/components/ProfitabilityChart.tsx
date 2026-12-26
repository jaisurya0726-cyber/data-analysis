/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SaleRecord } from '../types/dashboard';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell } from 'recharts';
import { formatINR } from '../utils/formatters';

interface ProfitabilityChartProps {
  data: SaleRecord[];
}

export function ProfitabilityChart({ data }: ProfitabilityChartProps) {
  const subMap: { [key: string]: { subCategory: string; sales: number; profit: number } } = {};

  data.forEach((row) => {
    const sub = row.sub_category || 'Other';
    if (!subMap[sub]) {
      subMap[sub] = { subCategory: sub, sales: 0, profit: 0 };
    }
    subMap[sub].sales += row.sales_inr;
    subMap[sub].profit += row.profit_inr;
  });

  const chartData = Object.values(subMap)
    .sort((a, b) => b.profit - a.profit)
    .map((item) => ({
      ...item,
      Sales: Math.round(item.sales),
      Profit: Math.round(item.profit),
    }));

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 flex flex-col h-[380px]">
      <div className="mb-3">
        <h2 className="text-sm font-bold text-slate-950">Sub-Category Profitability</h2>
        <p className="text-xs text-slate-500">Green = Profitable, Red = Loss-making sub-categories</p>
      </div>

      <div className="flex-1 w-full min-h-0">
        {chartData.length === 0 ? (
          <div className="h-full flex items-center justify-center text-xs text-slate-400">
            No data available for current filter selection.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 20, left: 10, bottom: 25 }} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis
                type="number"
                stroke="#64748b"
                fontSize={11}
                tickFormatter={(val) => `₹${val >= 100000 ? (val / 100000).toFixed(0) + 'L' : val}`}
              />
              <YAxis dataKey="subCategory" type="category" stroke="#64748b" fontSize={10} width={90} tickLine={false} />
              <Tooltip
                formatter={(value: any, name: any) => [formatINR(Number(value)), name]}
                contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '8px', fontSize: '12px' }}
              />
              <Bar dataKey="Profit" radius={[0, 4, 4, 0]} barSize={14}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.Profit >= 0 ? '#0d9488' : '#e11d48'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
