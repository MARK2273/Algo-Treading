# Algorithmic Trading Platform

A high-performance algorithm backtesting platform built with Next.js 14, TypeScript, Tailwind CSS, and PostgreSQL.

## Features

- **Strategy Editor**: Configure and run Moving Average Crossover strategies.
- **Backtesting Engine**: Pure TypeScript logic for calculating Equity Curve, Sharpe Ratio, and Drawdown.
- **Visual Analytics**: Interactive charts and performance metrics using Recharts.
- **Type Safety**: End-to-end TypeScript support from database to frontend.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Charts**: Recharts

## Getting Started

### Prerequisites

- Node.js 18+
- Docker & Docker Compose (for the database)

### Installation

1.  **Clone the repository** (if applicable) and install dependencies:
    ```bash
    npm install
    ```

2.  **Setup Database**:
    Start the PostgreSQL instance using Docker:
    ```bash
    docker-compose up -d
    ```
    This will start a Postgres container on port 5432 with the database `algotrade`.

3.  **Configure Environment**:
    Ensure your `.env` file contains the database URL:
    ```bash
    DATABASE_URL="postgresql://postgres:postgres@localhost:5432/algotrade?schema=public"
    ```

4.  **Run Migrations**:
    Apply the Prisma schema to the database:
    ```bash
    npx prisma migrate dev --name init
    ```

5.  **Run the Development Server**:
    ```bash
    npm run dev
    ```

    Open [http://localhost:3000](http://localhost:3000) with your browser.

## Project Structure

- `src/lib/backtestingEngine.ts`: Core trading logic.
- `src/components/StrategyForm.tsx`: UI for configuring backtests.
- `src/components/BacktestResults.tsx`: Visualization of results.
- `src/app/api/backtest/route.ts`: API endpoint to run backtests and save results.
- `prisma/schema.prisma`: Database schema definition.

## Usage

1.  Navigate to the home page and click "Start Backtesting".
2.  Enter the stock symbol (e.g., AAPL), date range, and moving average periods.
3.  Click "Run Backtest".
4.  View the detailed performance report including Total Return, Sharpe Ratio, and Equity Curve.
