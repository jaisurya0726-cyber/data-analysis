/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SaleRecord } from '../types/dashboard';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { formatINR } from '../utils/formatters';

interface RegionalMapChartProps {
  data: SaleRecord[];
  onSelectRegion?: (region: string) => void;
}

export function RegionalMapChart({ data }: RegionalMapChartProps) {
  const regMap: { [key: string]: { region: string; sales: number; profit: number; orders: number } } = {};

  data.forEach((row) => {
    const reg = row.region || 'Unknown';
    if (!regMap[reg]) {
      regMap[reg] = { region: reg, sales: 0, profit: 0, orders: 0 };
    }
    regMap[reg].sales += row.sales_inr;
    regMap[reg].profit += row.profit_inr;
    regMap[reg].orders += 1;
  });

  const chartData = Object.values(regMap)
    .sort((a, b) => b.sales - a.sales)
    .map((item) => ({
      ...item,
      Sales: Math.round(item.sales),
      Profit: Math.round(item.profit),
      margin: item.sales > 0 ? (item.profit / item.sales) * 100 : 0,
    }));

  const topRegion = chartData[0]?.region || 'N/A';

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 flex flex-col h-[380px]">
      <div className="mb-3">
        <h2 className="text-sm font-bold text-slate-950">Sales by Region</h2>
        <p className="text-xs text-slate-500">
          Top performing region is <span className="font-semibold text-teal-700">{topRegion}</span>
        </p>
      </div>

      <div className="flex-1 w-full min-h-0">
        {chartData.length === 0 ? (
          <div className="h-full flex items-center justify-center text-xs text-slate-400">
            No data available for current filter selection.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 20, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="region" stroke="#64748b" fontSize={11} tickLine={false} />
              <YAxis
                stroke="#64748b"
                fontSize={11}
                tickLine={false}
                tickFormatter={(val) => `₹${val >= 100000 ? (val / 100000).toFixed(0) + 'L' : val}`}
              />
              <Tooltip
                formatter={(value: any, name: any) => [
                  name === 'Sales' || name === 'Profit' ? formatINR(Number(value)) : value,
                  name,
                ]}
                contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '8px', fontSize: '12px' }}
              />
              <Bar dataKey="Sales" fill="#0f766e" radius={[4, 4, 0, 0]} barSize={32} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
