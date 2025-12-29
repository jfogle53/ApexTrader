import { TrendingUp, TrendingDown, ArrowUp, ArrowDown } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface StrategyMetricsProps {
  title: string;
  value: string;
  trend: "up" | "down" | "neutral";
  color: "green" | "red" | "blue";
}

export default function StrategyMetrics({ title, value, trend, color }: StrategyMetricsProps) {
  const getTrendIcon = () => {
    if (trend === "up") return <ArrowUp className="h-4 w-4" />;
    if (trend === "down") return <ArrowDown className="h-4 w-4" />;
    return null;
  };

  const getColorClasses = () => {
    switch (color) {
      case "green": return "text-green-600 bg-green-50 border-green-200";
      case "red": return "text-red-600 bg-red-50 border-red-200";
      case "blue": return "text-blue-600 bg-blue-50 border-blue-200";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  return (
    <Card className={`border-l-4 ${getColorClasses()}`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="mt-1 text-2xl font-semibold text-gray-900">{value}</p>
          </div>
          <div className="flex items-center gap-1 p-2 bg-white rounded-lg shadow-sm">
            {getTrendIcon()}
            <div className={`w-2 h-2 rounded-full ${color === 'green' ? 'bg-green-400' : color === 'red' ? 'bg-red-400' : 'bg-blue-400'}`} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}