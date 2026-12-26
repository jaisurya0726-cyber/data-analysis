/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { X, FileText, Image as ImageIcon } from 'lucide-react';

interface ReferenceModalProps {
  initialTab?: 'brief' | 'wireframe';
  onClose: () => void;
}

export function ReferenceModal({ initialTab = 'brief', onClose }: ReferenceModalProps) {
  const [tab, setTab] = useState<'brief' | 'wireframe'>(initialTab);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden border border-slate-200">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="flex bg-slate-800 rounded-lg p-1 border border-slate-700">
              <button
                onClick={() => setTab('brief')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                  tab === 'brief' ? 'bg-teal-600 text-white shadow' : 'text-slate-300 hover:text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Dashboard Brief</span>
              </button>
              <button
                onClick={() => setTab('wireframe')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                  tab === 'wireframe' ? 'bg-teal-600 text-white shadow' : 'text-slate-300 hover:text-white'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Wireframe Layout</span>
              </button>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg bg-slate-800 hover:bg-slate-700 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
          {tab === 'brief' ? (
            <div className="space-y-6 text-slate-800">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h2 className="text-xl font-bold text-slate-900 mb-2">Dashboard Brief: Data Analytics Internship, Task 5</h2>
                <p className="text-xs text-slate-500 mb-4">From: Head of Sales | To: Data Analyst Intern</p>
                <p className="text-sm text-slate-700 mb-4">
                  "We review sales every Monday. I need one page that answers these questions in under a minute:"
                </p>
                <ul className="list-disc list-inside text-sm space-y-2 text-slate-700 mb-6">
                  <li>How much did we sell and earn this period, and is it more or less than last year?</li>
                  <li>Which months are strong and weak?</li>
                  <li>Which categories and sub-categories bring sales, and which lose money?</li>
                  <li>Which states and cities are growing?</li>
                </ul>

                <h3 className="text-sm font-bold text-slate-900 mb-2">KPIs for the Top Row</h3>
                <div className="overflow-x-auto mb-6">
                  <table className="w-full text-left text-xs border border-slate-200 rounded-lg overflow-hidden">
                    <thead className="bg-slate-100 text-slate-700 font-semibold">
                      <tr>
                        <th className="p-3 border-b">KPI</th>
                        <th className="p-3 border-b">Definition</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      <tr>
                        <td className="p-3 font-medium">Total sales</td>
                        <td className="p-3 text-slate-600">Sum of sales_inr for the selected period</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium">Profit and margin</td>
                        <td className="p-3 text-slate-600">Sum of profit_inr; margin = profit / sales</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium">Orders</td>
                        <td className="p-3 text-slate-600">Count of distinct order_id</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium">Average order value</td>
                        <td className="p-3 text-slate-600">Total sales / orders</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium">Sales growth</td>
                        <td className="p-3 text-slate-600">Sales in the period vs the same period last year, in %</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 className="text-sm font-bold text-slate-900 mb-2">Done Means</h3>
                <ul className="list-disc list-inside text-xs space-y-1 text-slate-600">
                  <li>Every chart responds to the filters.</li>
                  <li>Every chart title states the insight, not just the metric.</li>
                  <li>A new person understands the main point in 10 seconds.</li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="text-center">
                <h3 className="text-sm font-bold text-slate-900 mb-1">Dashboard Wireframe Reference</h3>
                <p className="text-xs text-slate-500">Original layout sketch from project requirements</p>
              </div>
              <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-200 max-w-3xl">
                <img
                  src="/dashboard_wireframe.png"
                  alt="Dashboard Wireframe"
                  className="w-full h-auto rounded-lg border border-slate-100"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
