/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { KPIMetrics } from '../types/dashboard';
import { formatINR, formatNumber, formatPercent } from '../utils/formatters';
import { TrendingUp, TrendingDown, DollarSign, Award, ShoppingCart, BarChart2, Package } from 'lucide-react';

interface KpiRowProps {
  kpis: KPIMetrics;
}

export function KpiRow({ kpis }: KpiRowProps) {
  const isPositiveGrowth = kpis.salesGrowth >= 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {/* 1. Total Sales */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 hover:shadow-md transition">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Total Sales</span>
          <div className="bg-teal-50 p-2 rounded-lg text-teal-600">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-3">
          <div className="text-2xl font-bold text-slate-900">{formatINR(kpis.totalSales)}</div>
          <div className="flex items-center gap-1.5 mt-1.5 text-xs">
            <span
              className={`inline-flex items-center font-semibold px-1.5 py-0.5 rounded ${
                isPositiveGrowth ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
              }`}
            >
              {isPositiveGrowth ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
              {formatPercent(kpis.salesGrowth)}
            </span>
            <span className="text-slate-500">vs prior period</span>
          </div>
        </div>
      </div>

      {/* 2. Profit & Margin */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 hover:shadow-md transition">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Profit & Margin</span>
          <div className="bg-blue-50 p-2 rounded-lg text-blue-600">
            <Award className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-3">
          <div className="text-2xl font-bold text-slate-900">{formatINR(kpis.totalProfit)}</div>
          <div className="flex items-center gap-1.5 mt-1.5 text-xs">
            <span className="font-semibold text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded">
              Margin: {kpis.profitMargin.toFixed(1)}%
            </span>
            <span className="text-slate-500">net return</span>
          </div>
        </div>
      </div>

      {/* 3. Orders */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 hover:shadow-md transition">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Orders</span>
          <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600">
            <ShoppingCart className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-3">
          <div className="text-2xl font-bold text-slate-900">{formatNumber(kpis.totalOrders)}</div>
          <div className="flex items-center gap-1.5 mt-1.5 text-xs text-slate-500">
            <span className="font-medium text-slate-700">{formatNumber(kpis.totalQuantity)}</span>
            <span>units total quantity</span>
          </div>
        </div>
      </div>

      {/* 4. Average Order Value */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 hover:shadow-md transition">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Avg Order Value</span>
          <div className="bg-amber-50 p-2 rounded-lg text-amber-600">
            <BarChart2 className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-3">
          <div className="text-2xl font-bold text-slate-900">{formatINR(kpis.avgOrderValue)}</div>
          <div className="flex items-center gap-1.5 mt-1.5 text-xs text-slate-500">
            <span>Sales / Total Orders</span>
          </div>
        </div>
      </div>

      {/* 5. Sales Growth vs Last Year */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 hover:shadow-md transition">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">YoY Growth</span>
          <div className={`p-2 rounded-lg ${isPositiveGrowth ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
            <Package className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-3">
          <div className={`text-2xl font-bold ${isPositiveGrowth ? 'text-emerald-600' : 'text-rose-600'}`}>
            {formatPercent(kpis.salesGrowth)}
          </div>
          <div className="flex items-center gap-1.5 mt-1.5 text-xs text-slate-500">
            <span>Compared to previous year</span>
          </div>
        </div>
      </div>
    </div>
  );
}
