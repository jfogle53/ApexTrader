"use client";

import { useState, useEffect } from "react";
import EquityCurve from "@/components/EquityCurve";
import TradeList from "@/components/TradeList";
import StrategyMetrics from "@/components/StrategyMetrics";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Search, RefreshCw, Play, TrendingUp, TrendingDown, List } from "lucide-react";

export default function Dashboard() {
  const [symbols, setSymbols] = useState(["BTC-USD", "AAPL", "NVDA", "TSLA"]);
  const [selectedSymbol, setSelectedSymbol] = useState("BTC-USD");
  const [startDate, setStartDate] = useState("2020-01-01");
  const [endDate, setEndDate] = useState("2025-12-29");
  const [strategy, setStrategy] = useState("sma_crossover");
  const [backtestResults, setBacktestResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const strategies = [
    { value: "sma_crossover", label: "SMA Crossover" },
    { value: "rsi_mean_reversion", label: "RSI Mean Reversion" },
    { value: "ml_momentum", label: "ML Momentum" },
  ];

  const runBacktest = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/backtest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          symbol: selectedSymbol,
          start: startDate,
          end: endDate,
          strategy: strategy,
        }),
      });

      const result = await response.json();
      setBacktestResults(result);
    } catch (error) {
      console.error("Backtest failed:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Run initial backtest on load
    runBacktest();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">ApexTrader Dashboard</h1>
              <p className="mt-1 text-sm text-gray-500">Algorithmic Trading & Backtesting Platform</p>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                onClick={runBacktest} 
                disabled={loading}
                className="flex items-center gap-2"
              >
                {loading ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
                Run Backtest
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Controls */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Backtest Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-4 gap-4 p-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Symbol</label>
              <Select value={selectedSymbol} onValueChange={setSelectedSymbol}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {symbols.map((symbol) => (
                    <SelectItem key={symbol} value={symbol}>{symbol}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Strategy</label>
              <Select value={strategy} onValueChange={setStrategy}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {strategies.map((s) => (
                    <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Start Date</label>
              <Input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">End Date</label>
              <Input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full"
              />
            </div>
          </CardContent>
        </Card>

        {/* Metrics Grid */}
        {backtestResults && (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">
            <StrategyMetrics
              title="Sharpe Ratio"
              value={backtestResults.sharpe_ratio?.toFixed(2)}
              trend={backtestResults.sharpe_ratio > 1 ? "up" : "down"}
              color={backtestResults.sharpe_ratio > 1 ? "green" : "red"}
            />
            <StrategyMetrics
              title="Total Return"
              value={`${(backtestResults.total_return * 100).toFixed(1)}%`}
              trend="up"
              color="green"
            />
            <StrategyMetrics
              title="Max Drawdown"
              value={`${(backtestResults.max_drawdown * 100).toFixed(1)}%`}
              trend="down"
              color="red"
            />
            <StrategyMetrics
              title="Win Rate"
              value={`${(backtestResults.win_rate * 100).toFixed(1)}%`}
              trend="up"
              color="green"
            />
            <StrategyMetrics
              title="Total Trades"
              value={backtestResults.trades.toString()}
              trend="neutral"
              color="blue"
            />
            <StrategyMetrics
              title="Avg Trade"
              value={`$${(backtestResults.avg_trade || 0).toFixed(2)}`}
              trend="up"
              color="green"
            />
          </div>
        )}

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Equity Curve */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Equity Curve
              </CardTitle>
            </CardHeader>
            <CardContent>
              {backtestResults ? (
                <EquityCurve
                  equityCurve={backtestResults.equity_curve}
                  trades={backtestResults.trades}
                />
              ) : (
                <div className="flex items-center justify-center h-96 bg-gray-50 rounded-lg">
                  <Play className="h-12 w-12 text-gray-400" />
                  <p className="ml-3 text-gray-500">Run a backtest to see results</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Trade List */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <List className="h-5 w-5" />
                Trade History
              </CardTitle>
            </CardHeader>
            <CardContent>
              {backtestResults ? (
                <TradeList trades={backtestResults.trades} />
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-500">No trades yet</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}