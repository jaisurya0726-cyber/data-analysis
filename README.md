# India Store Sales Analytics Dashboard

A React and TypeScript dashboard for exploring India store sales, profit, regional performance, categories, cities, and customer segments.

## Features

- Sales and profitability KPIs
- Sales trend and category analysis
- Regional and top-city visualizations
- Segment and profitability views
- Interactive filters and data table
- CSV-backed dashboard data

## Tech Stack

- React 19
- TypeScript
- Vite
- Recharts
- Papa Parse
- Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm

### Install and Run

```bash
npm install
npm run dev
```

The development server is configured to run on port 3000.

### Production Build

```bash
npm run build
npm run preview
```

## Data

The dashboard loads `public/store_sales_india.csv` and uses fields including order date, region, state, city, category, segment, sales, discount, and profit.

## Scripts

- `npm run dev` - start the Vite development server
- `npm run build` - create a production build
- `npm run preview` - preview the production build
- `npm run lint` - run the TypeScript type check
