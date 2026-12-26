/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BarChart3, FileText, Image as ImageIcon, Table, RefreshCw } from 'lucide-react';

interface HeaderProps {
  periodLabel: string;
  onOpenBrief: () => void;
  onOpenWireframe: () => void;
  onOpenTable: () => void;
  onResetFilters: () => void;
  totalRecords: number;
}

export function Header({
  periodLabel,
  onOpenBrief,
  onOpenWireframe,
  onOpenTable,
  onResetFilters,
  totalRecords,
}: HeaderProps) {
  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-30 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="bg-teal-600 p-2.5 rounded-xl shadow-md flex items-center justify-center">
            <BarChart3 className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                India Store Sales Analytics Dashboard
              </h1>
              <span className="hidden sm:inline-block px-2.5 py-0.5 text-xs font-semibold bg-teal-500/20 text-teal-400 rounded-full border border-teal-500/30">
                Executive BI
              </span>
            </div>
            <p className="text-sm text-slate-400 mt-0.5">
              Sales Overview <span className="text-teal-300 font-medium">({periodLabel})</span> • {totalRecords.toLocaleString('en-IN')} order lines loaded
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={onResetFilters}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700 transition"
            title="Reset all filters"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
          <button
            onClick={onOpenBrief}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700 transition"
          >
            <FileText className="w-3.5 h-3.5 text-teal-400" />
            <span>Dashboard Brief</span>
          </button>
          <button
            onClick={onOpenWireframe}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700 transition"
          >
            <ImageIcon className="w-3.5 h-3.5 text-blue-400" />
            <span>Wireframe</span>
          </button>
          <button
            onClick={onOpenTable}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-500 rounded-lg shadow transition"
          >
            <Table className="w-3.5 h-3.5" />
            <span>Data Table</span>
          </button>
        </div>
      </div>
    </header>
  );
}
