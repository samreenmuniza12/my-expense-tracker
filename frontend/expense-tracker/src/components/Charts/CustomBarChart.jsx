import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import { chartColors } from './chartColors';

const formatIncomeAmount = new Intl.NumberFormat("en-US", { maximumFractionDigits: 10 });

const CustomBarChart = ({ data, xAxisKey = "month", color }) => {
    
    const renderTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            const { category, amount, entries } = payload[0].payload;
            return (
                <div className="bg-white shadow-md rounded-lg p-2 border border-gray-300">
                    <p className="text-xs font-semibold mb-1" style={{ color }}>{category ?? label}</p>
                    <p className="text-sm text-gray-600">
                        {entries ? "Total income: " : "Amount: "}
                        <span className="text-sm font-medium text-gray-900">
                            {entries ? formatIncomeAmount.format(amount) : amount}
                        </span>
                    </p>
                    {entries && (
                        <ul className="mt-2 space-y-1 border-t border-gray-200 pt-2 text-xs text-gray-600">
                            {entries.map((entry, index) => (
                                <li key={entry.id ?? index} className="flex justify-between gap-4">
                                    <span className="min-w-0 max-w-40 wrap-break-word">{entry.source || `Entry ${index + 1}`}</span>
                                    <span className="shrink-0 font-medium text-gray-900">{formatIncomeAmount.format(entry.amount)}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            );
        }
        return null;
    };

  return (
    <div className="bg-white mt-6">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
            <CartesianGrid stroke="none"/>
            <XAxis dataKey={xAxisKey} tick={{ fontSize: 12, fill: chartColors.axis }} stroke="none"/>
            <YAxis tick={{ fontSize: 12, fill: chartColors.axis }} stroke="none"/>
            <Tooltip content={renderTooltip} cursor={{ fill: color, fillOpacity: 0.08 }} />
            <Bar
              dataKey="amount"
              fill={color}
              radius={[10, 10, 0, 0]}
            />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default CustomBarChart;
