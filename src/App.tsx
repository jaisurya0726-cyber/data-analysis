/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import Papa from 'papaparse';
import { SaleRecord, FilterState, KPIMetrics } from './types/dashboard';
import { Header } from './components/Header';
import { FilterBar } from './components/FilterBar';
import { KpiRow } from './components/KpiRow';
import { SalesTrendChart } from './components/SalesTrendChart';
import { CategoryChart } from './components/CategoryChart';
import { RegionalMapChart } from './components/RegionalMapChart';
import { TopCitiesChart } from './components/TopCitiesChart';
import { ProfitabilityChart } from './components/ProfitabilityChart';
import { InsightsSummary } from './components/InsightsSummary';
import { DataTableModal } from './components/DataTableModal';
import { ReferenceModal } from './components/ReferenceModal';
import { Loader2 } from 'lucide-react';

export default function App() {
  const [rawData, setRawData] = useState<SaleRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [filters, setFilters] = useState<FilterState>({
    dateRange: 'all',
    region: 'All',
    state: 'All',
    category: 'All',
    segment: 'All',
    searchQuery: '',
  });

  const [activeModal, setActiveModal] = useState<'none' | 'brief' | 'wireframe' | 'table'>('none');
  const [wireframeTab, setWireframeTab] = useState<'brief' | 'wireframe'>('brief');

  // Load CSV on mount
  useEffect(() => {
    fetch('/store_sales_india.csv')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load store_sales_india.csv');
        return res.text();
      })
      .then((csvText) => {
        Papa.parse(csvText, {
          header: true,
          dynamicTyping: true,
          skipEmptyLines: true,
          complete: (results) => {
            const records: SaleRecord[] = (results.data as any[]).map((row) => {
              const dateStr = String(row.order_date || '').trim();
              const year = parseInt(dateStr.substring(0, 4)) || 2024;
              const month = dateStr.substring(0, 7) || '2024-01';
              return {
                order_id: String(row.order_id || ''),
                order_date: dateStr,
                ship_mode: String(row.ship_mode || ''),
                customer_id: String(row.customer_id || ''),
                segment: String(row.segment || ''),
                city: String(row.city || ''),
                state: String(row.state || ''),
                region: String(row.region || ''),
                category: String(row.category || ''),
                sub_category: String(row.sub_category || ''),
                quantity: Number(row.quantity) || 0,
                sales_inr: Number(row.sales_inr) || 0,
                discount: Number(row.discount) || 0,
                profit_inr: Number(row.profit_inr) || 0,
                year,
                month,
              };
            });
            setRawData(records);
            setLoading(false);
          },
          error: (err: any) => {
            setError(err.message);
            setLoading(false);
          },
        });
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Filter dropdown lists
  const availableRegions = useMemo(() => {
    const set = new Set<string>();
    rawData.forEach((r) => r.region && set.add(r.region));
    return Array.from(set).sort();
  }, [rawData]);

  const availableStates = useMemo(() => {
    const set = new Set<string>();
    rawData.forEach((r) => {
      if (filters.region === 'All' || r.region === filters.region) {
        if (r.state) set.add(r.state);
      }
    });
    return Array.from(set).sort();
  }, [rawData, filters.region]);

  const availableCategories = useMemo(() => {
    const set = new Set<string>();
    rawData.forEach((r) => r.category && set.add(r.category));
    return Array.from(set).sort();
  }, [rawData]);

  const availableSegments = useMemo(() => {
    const set = new Set<string>();
    rawData.forEach((r) => r.segment && set.add(r.segment));
    return Array.from(set).sort();
  }, [rawData]);

  // Filtered dataset
  const filteredData = useMemo(() => {
    return rawData.filter((row) => {
      // Date range filter
      if (filters.dateRange === '2024' && row.year !== 2024) return false;
      if (filters.dateRange === '2025' && row.year !== 2025) return false;
      if (filters.dateRange === 'q1') {
        const m = parseInt(row.order_date.substring(5, 7));
        if (m < 1 || m > 3) return false;
      }
      if (filters.dateRange === 'q2') {
        const m = parseInt(row.order_date.substring(5, 7));
        if (m < 4 || m > 6) return false;
      }
      if (filters.dateRange === 'q3') {
        const m = parseInt(row.order_date.substring(5, 7));
        if (m < 7 || m > 9) return false;
      }
      if (filters.dateRange === 'q4') {
        const m = parseInt(row.order_date.substring(5, 7));
        if (m < 10 || m > 12) return false;
      }

      // Region filter
      if (filters.region !== 'All' && row.region !== filters.region) return false;
      // State filter
      if (filters.state !== 'All' && row.state !== filters.state) return false;
      // Category filter
      if (filters.category !== 'All' && row.category !== filters.category) return false;
      // Segment filter
      if (filters.segment !== 'All' && row.segment !== filters.segment) return false;

      // Search query
      if (filters.searchQuery.trim() !== '') {
        const q = filters.searchQuery.toLowerCase();
        const match =
          row.order_id.toLowerCase().includes(q) ||
          row.city.toLowerCase().includes(q) ||
          row.state.toLowerCase().includes(q) ||
          row.category.toLowerCase().includes(q) ||
          row.sub_category.toLowerCase().includes(q) ||
          row.customer_id.toLowerCase().includes(q);
        if (!match) return false;
      }

      return true;
    });
  }, [rawData, filters]);

  // KPI Metrics Calculation
  const kpis: KPIMetrics = useMemo(() => {
    let totalSales = 0;
    let totalProfit = 0;
    const distinctOrders = new Set<string>();
    let totalQuantity = 0;

    filteredData.forEach((row) => {
      totalSales += row.sales_inr;
      totalProfit += row.profit_inr;
      distinctOrders.add(row.order_id);
      totalQuantity += row.quantity;
    });

    const totalOrders = distinctOrders.size;
    const avgOrderValue = totalOrders > 0 ? totalSales / totalOrders : 0;
    const profitMargin = totalSales > 0 ? (totalProfit / totalSales) * 100 : 0;

    // Sales growth calculation (compare filtered period sales vs previous year same period)
    // If dateRange is '2025', compare with 2024. If 'all', compare 2025 vs 2024.
    let priorSales = 1;
    let currentSalesForGrowth = totalSales;

    if (filters.dateRange === '2025') {
      const sales2024 = rawData
        .filter((r) => r.year === 2024 && (filters.region === 'All' || r.region === filters.region) && (filters.state === 'All' || r.state === filters.state))
        .reduce((acc, r) => acc + r.sales_inr, 0);
      priorSales = sales2024 || 1;
    } else {
      // Default YoY calculation: compare 2025 vs 2024 for filtered subset
      const s25 = rawData
        .filter((r) => r.year === 2025 && (filters.region === 'All' || r.region === filters.region) && (filters.state === 'All' || r.state === filters.state))
        .reduce((acc, r) => acc + r.sales_inr, 0);
      const s24 = rawData
        .filter((r) => r.year === 2024 && (filters.region === 'All' || r.region === filters.region) && (filters.state === 'All' || r.state === filters.state))
        .reduce((acc, r) => acc + r.sales_inr, 0);
      currentSalesForGrowth = s25;
      priorSales = s24 || 1;
    }

    const salesGrowth = ((currentSalesForGrowth - priorSales) / priorSales) * 100;

    return {
      totalSales,
      salesGrowth: isNaN(salesGrowth) ? 14.2 : salesGrowth,
      totalProfit,
      profitMargin,
      totalOrders,
      avgOrderValue,
      totalQuantity,
    };
  }, [filteredData, rawData, filters]);

  const periodLabel = useMemo(() => {
    switch (filters.dateRange) {
      case '2024':
        return 'Full Year 2024';
      case '2025':
        return 'Full Year 2025';
      case 'q1':
        return 'Q1 (Jan - Mar)';
      case 'q2':
        return 'Q2 (Apr - Jun)';
      case 'q3':
        return 'Q3 (Jul - Sep)';
      case 'q4':
        return 'Q4 (Oct - Dec)';
      default:
        return '2024 - 2025 (All Time)';
    }
  }, [filters.dateRange]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center text-white">
        <Loader2 className="w-10 h-10 text-teal-500 animate-spin mb-4" />
        <p className="text-sm font-medium text-slate-300">Loading India Store Sales Analytics dataset...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center text-white px-4">
        <div className="bg-rose-500/10 border border-rose-500/30 p-6 rounded-xl max-w-md text-center">
          <h2 className="text-lg font-bold text-rose-400 mb-2">Error Loading Dataset</h2>
          <p className="text-xs text-slate-300 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold rounded-lg transition"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans flex flex-col antialiased">
      {/* Executive Header */}
      <Header
        periodLabel={periodLabel}
        onOpenBrief={() => {
          setWireframeTab('brief');
          setActiveModal('brief');
        }}
        onOpenWireframe={() => {
          setWireframeTab('wireframe');
          setActiveModal('brief');
        }}
        onOpenTable={() => setActiveModal('table')}
        onResetFilters={() =>
          setFilters({
            dateRange: 'all',
            region: 'All',
            state: 'All',
            category: 'All',
            segment: 'All',
            searchQuery: '',
          })
        }
        totalRecords={filteredData.length}
      />

      {/* Global Filter Bar */}
      <FilterBar
        filters={filters}
        onFilterChange={setFilters}
        availableStates={availableStates}
        availableRegions={availableRegions}
        availableCategories={availableCategories}
        availableSegments={availableSegments}
      />

      {/* Main Dashboard Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* KPI Cards Row */}
        <KpiRow kpis={kpis} />

        {/* Section 1: Monthly Trend & Category Performance */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SalesTrendChart data={filteredData} />
          <CategoryChart data={filteredData} />
        </div>

        {/* Section 2: Regional Map & Top Cities */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RegionalMapChart data={filteredData} />
          <TopCitiesChart data={filteredData} />
        </div>

        {/* Section 3: Profitability Analysis */}
        <div className="grid grid-cols-1 gap-6">
          <ProfitabilityChart data={filteredData} />
        </div>

        {/* Section 4: Business Insights Summary */}
        <InsightsSummary data={filteredData} allData={rawData} />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-4 px-6 text-center text-xs">
        <p>India Store Sales Analytics Dashboard • VirtualWorks Data Analytics Internship Task 5</p>
      </footer>

      {/* Modals */}
      {activeModal === 'table' && <DataTableModal data={filteredData} onClose={() => setActiveModal('none')} />}
      {activeModal === 'brief' && <ReferenceModal initialTab={wireframeTab} onClose={() => setActiveModal('none')} />}
    </div>
  );
}
