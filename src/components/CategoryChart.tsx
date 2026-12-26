/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SaleRecord } from '../types/dashboard';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';
import { formatINR } from '../utils/formatters';

interface CategoryChartProps {
  data: SaleRecord[];
}

export function CategoryChart({ data }: CategoryChartProps) {
  const catMap: { [key: string]: { category: string; sales: number; profit: number } } = {};

  data.forEach((row) => {
    const cat = row.category || 'Other';
    if (!catMap[cat]) {
      catMap[cat] = { category: cat, sales: 0, profit: 0 };
    }
    catMap[cat].sales += row.sales_inr;
    catMap[cat].profit += row.profit_inr;
  });

  const chartData = Object.values(catMap)
    .sort((a, b) => b.sales - a.sales)
    .map((item) => ({
      ...item,
      Sales: Math.round(item.sales),
      Profit: Math.round(item.profit),
    }));

  const topCategory = chartData[0]?.category || 'N/A';

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 flex flex-col h-[380px]">
      <div className="mb-3">
        <h2 className="text-sm font-bold text-slate-950">Sales by Category</h2>
        <p className="text-xs text-slate-500">
          Leading category is <span className="font-semibold text-teal-700">{topCategory}</span> (sorted largest to smallest)
        </p>
      </div>

      <div className="flex-1 w-full min-h-0">
        {chartData.length === 0 ? (
          <div className="h-full flex items-center justify-center text-xs text-slate-400">
            No data available for current filter selection.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 20, left: 10, bottom: 5 }} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis
                type="number"
                stroke="#64748b"
                fontSize={11}
                tickFormatter={(val) => `₹${val >= 100000 ? (val / 100000).toFixed(0) + 'L' : val}`}
              />
              <YAxis dataKey="category" type="category" stroke="#64748b" fontSize={11} width={100} tickLine={false} />
              <Tooltip
                formatter={(value: any, name: any) => [formatINR(Number(value)), name]}
                contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '8px', fontSize: '12px' }}
              />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
              <Bar dataKey="Sales" fill="#0d9488" radius={[0, 4, 4, 0]} barSize={20} />
              <Bar dataKey="Profit" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
