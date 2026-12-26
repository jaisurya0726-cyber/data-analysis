/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SaleRecord } from '../types/dashboard';
import { formatINR } from '../utils/formatters';
import { Lightbulb, TrendingUp, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface InsightsSummaryProps {
  data: SaleRecord[];
  allData: SaleRecord[];
}

export function InsightsSummary({ data }: InsightsSummaryProps) {
  if (data.length === 0) return null;

  // Calculate insights from current filtered data
  let totalSales = 0;
  let totalProfit = 0;
  const regionSales: { [key: string]: number } = {};
  const stateSales: { [key: string]: number } = {};
  const categoryProfit: { [key: string]: number } = {};

  data.forEach((row) => {
    totalSales += row.sales_inr;
    totalProfit += row.profit_inr;
    regionSales[row.region] = (regionSales[row.region] || 0) + row.sales_inr;
    stateSales[row.state] = (stateSales[row.state] || 0) + row.sales_inr;
    categoryProfit[row.category] = (categoryProfit[row.category] || 0) + row.profit_inr;
  });

  const bestRegion = Object.entries(regionSales).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';
  const bestState = Object.entries(stateSales).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';
  const mostProfitableCat = Object.entries(categoryProfit).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';

  const margin = totalSales > 0 ? (totalProfit / totalSales) * 100 : 0;

  return (
    <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-xl p-6 shadow-md border border-slate-700 text-white">
      <div className="flex items-center gap-2.5 mb-4">
        <div className="bg-teal-500/20 p-2 rounded-lg text-teal-400 border border-teal-500/30">
          <Lightbulb className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-base font-bold text-white">Executive Sales Insights & Weekly Review</h2>
          <p className="text-xs text-slate-400">Quick answers for Monday sales review in under 60 seconds</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700/60">
          <div className="flex items-center gap-2 text-teal-400 text-xs font-semibold mb-1">
            <TrendingUp className="w-4 h-4" />
            <span>Top Performing Region</span>
          </div>
          <div className="text-lg font-bold text-white">{bestRegion}</div>
          <p className="text-xs text-slate-400 mt-1">
            Generated highest regional revenue of {formatINR(regionSales[bestRegion] || 0)}
          </p>
        </div>

        <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700/60">
          <div className="flex items-center gap-2 text-blue-400 text-xs font-semibold mb-1">
            <CheckCircle2 className="w-4 h-4" />
            <span>Leading State</span>
          </div>
          <div className="text-lg font-bold text-white">{bestState}</div>
          <p className="text-xs text-slate-400 mt-1">
            Top state contributor with {formatINR(stateSales[bestState] || 0)} in sales
          </p>
        </div>

        <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700/60">
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold mb-1">
            <TrendingUp className="w-4 h-4" />
            <span>Most Profitable Category</span>
          </div>
          <div className="text-lg font-bold text-white">{mostProfitableCat}</div>
          <p className="text-xs text-slate-400 mt-1">
            Net profit contribution of {formatINR(categoryProfit[mostProfitableCat] || 0)}
          </p>
        </div>

        <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700/60">
          <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold mb-1">
            <AlertTriangle className="w-4 h-4" />
            <span>Overall Profit Health</span>
          </div>
          <div className="text-lg font-bold text-white">{margin.toFixed(1)}% Margin</div>
          <p className="text-xs text-slate-400 mt-1">
            Total net profit of {formatINR(totalProfit)} across active filter
          </p>
        </div>
      </div>
    </div>
  );
}
