/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SaleRecord {
  order_id: string;
  order_date: string;
  ship_mode: string;
  customer_id: string;
  segment: string;
  city: string;
  state: string;
  region: string;
  category: string;
  sub_category: string;
  quantity: number;
  sales_inr: number;
  discount: number;
  profit_inr: number;
  year: number;
  month: string; // YYYY-MM
}

export interface FilterState {
  dateRange: 'all' | '2024' | '2025' | 'q1' | 'q2' | 'q3' | 'q4';
  region: string;
  state: string;
  category: string;
  segment: string;
  searchQuery: string;
}

export interface KPIMetrics {
  totalSales: number;
  salesGrowth: number;
  totalProfit: number;
  profitMargin: number;
  totalOrders: number;
  avgOrderValue: number;
  totalQuantity: number;
}
