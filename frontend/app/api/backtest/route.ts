// frontend/app/api/backtest/route.ts

import { NextRequest, NextResponse } from "next/server";

// Named export for POST method (required)
export async function POST(request: NextRequest) {
  try {
    const { symbol, start, end, strategy } = await request.json();

    // Temporary mock data while backend API isn't ready yet
    // Remove this later when connecting to real Python backend
    const mockResults = {
      sharpe_ratio: 2.45,
      total_return: 4.32,
      max_drawdown: -0.18,
      win_rate: 0.58,
      trades: 42,
      avg_trade: 312.50,
      equity_curve: generateMockEquityCurve(start, end),
      trades_list: generateMockTrades(),
    };

    return NextResponse.json(mockResults);
  } catch (error) {
    console.error("Backtest API error:", error);
    return NextResponse.json(
      { error: "Failed to run backtest" },
      { status: 500 }
    );
  }
}

// Helper functions for mock data (delete later when real backend is connected)
function generateMockEquityCurve(start: string, end: string) {
  const startDate = new Date(start);
  const endDate = new Date(end);
  const days = Math.floor((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  const points = Math.min(100, days); // Limit to 100 points max

  const curve = [];
  let value = 10000;
  for (let i = 0; i < points; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + Math.floor(i * days / points));
    value *= 1 + (Math.random() - 0.48) * 0.03; // Realistic volatility
    curve.push({
      date: date.toISOString().split("T")[0],
      value: Math.round(value),
    });
  }
  return curve;
}

function generateMockTrades() {
  return [
    { id: 1, date: "2024-03-15", type: "BUY", symbol: "BTC-USD", price: 68000, size: 0.1, pnl: 0, pnl_pct: 0 },
    { id: 2, date: "2024-06-20", type: "SELL", symbol: "BTC-USD", price: 72000, size: 0.1, pnl: 4000, pnl_pct: 0.058 },
    { id: 3, date: "2024-08-10", type: "BUY", symbol: "BTC-USD", price: 61000, size: 0.15, pnl: 0, pnl_pct: 0 },
    { id: 4, date: "2024-11-05", type: "SELL", symbol: "BTC-USD", price: 75000, size: 0.15, pnl: 21000, pnl_pct: 0.344 },
  ];
}

// Optional: Allow GET for health check (not required but nice)
export async function GET() {
  return NextResponse.json({ status: "ApexTrader API ready", timestamp: new Date().toISOString() });
}