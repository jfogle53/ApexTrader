"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Trade {
  date: string;
  type: "BUY" | "SELL";
  price: number;
  size: number;
  pnl: number;
}

interface EquityCurveProps {
  equityCurve: { date: string; value: number }[];
  trades?: Trade[];  // Made optional
}

export default function EquityCurve({ equityCurve, trades = [] }: EquityCurveProps) {
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      const trade = trades.find(t => t.date === label);
      
      return (
        <Card className="p-3 bg-white border-gray-200 shadow-lg">
          <div className="flex justify-between items-start mb-2">
            <div>
              <p className="text-sm font-medium text-gray-900">{label}</p>
              <p className="text-xs text-gray-500">Portfolio Value</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-semibold">${data.value.toFixed(0)}</p>
              <p className="text-xs text-gray-500">
                {((data.value / equityCurve[0].value - 1) * 100).toFixed(1)}%
              </p>
            </div>
          </div>
          
          {trade && (
            <div className="pt-2 border-t border-gray-100">
              <div className="flex items-center justify-between">
                <Badge variant={trade.type === "BUY" ? "default" : "secondary"}>
                  {trade.type} {trade.size}
                </Badge>
                <span className={`text-sm font-medium ${trade.pnl >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ${trade.pnl.toFixed(0)}
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-1">Price: ${trade.price.toFixed(2)}</p>
            </div>
          )}
        </Card>
      );
    }
    return null;
  };

  // Safely extract dates with fallback to empty array
  const buyDates = Array.isArray(trades)
    ? trades.filter(t => t.type === "BUY").map(t => t.date)
    : [];

  const sellDates = Array.isArray(trades)
    ? trades.filter(t => t.type === "SELL").map(t => t.date)
    : [];

  return (
    <div className="h-[400px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={equityCurve} margin={{ top: 20, right: 30, left: 20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis 
            dataKey="date" 
            tickFormatter={(value) => {
              const date = new Date(value);
              return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            }}
            tick={{ fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis 
            tickFormatter={(value) => `$${value.toLocaleString()}`}
            tick={{ fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke="#3b82f6" 
            strokeWidth={3}
            dot={false}
            activeDot={{ r: 6 }}
          />
          
          {/* Buy signals - green dashed lines */}
          {buyDates.map((date, i) => (
            <ReferenceLine 
              key={`buy-${i}`} 
              x={date} 
              stroke="#10b981" 
              strokeDasharray="4 4"
              strokeWidth={2}
            />
          ))}

          {/* Sell signals - red dashed lines */}
          {sellDates.map((date, i) => (
            <ReferenceLine 
              key={`sell-${i}`} 
              x={date} 
              stroke="#ef4444" 
              strokeDasharray="4 4"
              strokeWidth={2}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}