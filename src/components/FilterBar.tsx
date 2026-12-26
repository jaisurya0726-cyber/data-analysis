/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FilterState } from '../types/dashboard';
import { Calendar, MapPin, Tag, Users, Search } from 'lucide-react';

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  availableStates: string[];
  availableRegions: string[];
  availableCategories: string[];
  availableSegments: string[];
}

export function FilterBar({
  filters,
  onFilterChange,
  availableStates,
  availableRegions,
  availableCategories,
  availableSegments,
}: FilterBarProps) {
  const handleChange = (key: keyof FilterState, value: string) => {
    const updated = { ...filters, [key]: value };
    // If region changes, reset state if state is not in region
    if (key === 'region') {
      updated.state = 'All';
    }
    onFilterChange(updated);
  };

  return (
    <div className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-3.5 shadow-sm">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          <FilterStateIcon className="w-4 h-4 text-teal-600" />
          <span>Global Filters</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 flex-1">
          {/* Date Range */}
          <div className="relative">
            <label className="block text-[11px] font-medium text-slate-500 mb-1">Date Range</label>
            <div className="relative">
              <Calendar className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
              <select
                value={filters.dateRange}
                onChange={(e) => handleChange('dateRange', e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-medium focus:ring-2 focus:ring-teal-500 focus:bg-white outline-none transition"
              >
                <option value="all">All Time (2024-2025)</option>
                <option value="2024">Full Year 2024</option>
                <option value="2025">Full Year 2025</option>
                <option value="q1">Q1 (Jan - Mar)</option>
                <option value="q2">Q2 (Apr - Jun)</option>
                <option value="q3">Q3 (Jul - Sep)</option>
                <option value="q4">Q4 (Oct - Dec)</option>
              </select>
            </div>
          </div>

          {/* Region */}
          <div className="relative">
            <label className="block text-[11px] font-medium text-slate-500 mb-1">Region</label>
            <div className="relative">
              <MapPin className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
              <select
                value={filters.region}
                onChange={(e) => handleChange('region', e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-medium focus:ring-2 focus:ring-teal-500 focus:bg-white outline-none transition"
              >
                <option value="All">All Regions ({availableRegions.length})</option>
                {availableRegions.map((reg) => (
                  <option key={reg} value={reg}>
                    {reg}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* State */}
          <div className="relative">
            <label className="block text-[11px] font-medium text-slate-500 mb-1">State</label>
            <div className="relative">
              <MapPin className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
              <select
                value={filters.state}
                onChange={(e) => handleChange('state', e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-medium focus:ring-2 focus:ring-teal-500 focus:bg-white outline-none transition"
              >
                <option value="All">All States ({availableStates.length})</option>
                {availableStates.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Category */}
          <div className="relative">
            <label className="block text-[11px] font-medium text-slate-500 mb-1">Category</label>
            <div className="relative">
              <Tag className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
              <select
                value={filters.category}
                onChange={(e) => handleChange('category', e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-medium focus:ring-2 focus:ring-teal-500 focus:bg-white outline-none transition"
              >
                <option value="All">All Categories</option>
                {availableCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Segment */}
          <div className="relative col-span-2 sm:col-span-1">
            <label className="block text-[11px] font-medium text-slate-500 mb-1">Segment & Search</label>
            <div className="flex gap-1.5">
              <div className="relative flex-1">
                <Users className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
                <select
                  value={filters.segment}
                  onChange={(e) => handleChange('segment', e.target.value)}
                  className="w-full pl-8 pr-2 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-medium focus:ring-2 focus:ring-teal-500 focus:bg-white outline-none transition"
                >
                  <option value="All">All Segments</option>
                  {availableSegments.map((seg) => (
                    <option key={seg} value={seg}>
                      {seg}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Search Input */}
        <div className="w-full lg:w-48">
          <label className="block text-[11px] font-medium text-slate-500 mb-1">Quick Search</label>
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
            <input
              type="text"
              placeholder="City, product..."
              value={filters.searchQuery}
              onChange={(e) => handleChange('searchQuery', e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-800 placeholder-slate-400 font-medium focus:ring-2 focus:ring-teal-500 focus:bg-white outline-none transition"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function FilterStateIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
    </svg>
  );
}
