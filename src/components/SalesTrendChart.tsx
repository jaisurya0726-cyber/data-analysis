/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SaleRecord } from '../types/dashboard';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';
import { formatINR } from '../utils/formatters';

interface SalesTrendChartProps {
  data: SaleRecord[];
}

export function SalesTrendChart({ data }: SalesTrendChartProps) {
  // Aggregate by month (YYYY-MM)
  const monthlyMap: { [key: string]: { month: string; sales: number; profit: number; orders: Set<string> } } = {};

  data.forEach((row) => {
    const m = row.order_date.substring(0, 7); // YYYY-MM
    if (!monthlyMap[m]) {
      monthlyMap[m] = { month: m, sales: 0, profit: 0, orders: new Set() };
    }
    monthlyMap[m].sales += row.sales_inr;
    monthlyMap[m].profit += row.profit_inr;
    monthlyMap[m].orders.add(row.order_id);
  });

  const chartData = Object.values(monthlyMap)
    .sort((a, b) => a.month.localeCompare(b.month))
    .map((item) => {
      // Format month e.g. "2024-01" -> "Jan 24"
      const [y, m] = item.month.split('-');
      const dateObj = new Date(parseInt(y), parseInt(m) - 1, 1);
      const monthLabel = dateObj.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
      return {
        monthKey: item.month,
        monthLabel,
        Sales: Math.round(item.sales),
        Profit: Math.round(item.profit),
        Orders: item.orders.size,
      };
    });

  // Find peak month
  let peakMonth = 'N/A';
  let peakSales = 0;
  chartData.forEach((d) => {
    if (d.Sales > peakSales) {
      peakSales = d.Sales;
      peakMonth = d.monthLabel;
    }
  });

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 flex flex-col h-[380px]">
      <div className="mb-3">
        <h2 className="text-sm font-bold text-slate-950">Monthly Sales Trend</h2>
        <p className="text-xs text-slate-500">
          Peak sales observed in <span className="font-semibold text-teal-700">{peakMonth}</span> ({formatINR(peakSales)})
        </p>
      </div>

      <div className="flex-1 w-full min-h-0">
        {chartData.length === 0 ? (
          <div className="h-full flex items-center justify-center text-xs text-slate-400">
            No data available for current filter selection.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 10, right: 20, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="monthLabel" stroke="#64748b" fontSize={11} tickLine={false} />
              <YAxis
                stroke="#64748b"
                fontSize={11}
                tickLine={false}
                tickFormatter={(val) => `₹${val >= 100000 ? (val / 100000).toFixed(0) + 'L' : val}`}
              />
              <Tooltip
                formatter={(value: any, name: any) => [formatINR(Number(value)), name]}
                labelStyle={{ fontWeight: 'bold', color: '#0f172a' }}
                contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '8px', fontSize: '12px' }}
              />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
              <Line
                type="monotone"
                dataKey="Sales"
                stroke="#0d9488"
                strokeWidth={2.5}
                dot={{ r: 3, fill: '#0d9488' }}
                activeDot={{ r: 6 }}
              />
              <Line
                type="monotone"
                dataKey="Profit"
                stroke="#3b82f6"
                strokeWidth={2}
                strokeDasharray="4 4"
                dot={{ r: 2, fill: '#3b82f6' }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
