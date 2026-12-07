import { XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Area, AreaChart } from 'recharts'
import { chartColors } from './chartColors';

const formatExpenseAmount = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 10,
});

const CustomLineChart = ({ data }) => {

  const renderTooltip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;

    const { date, amount, entries } = payload[0].payload;
    return (
      <div className="bg-white shadow-md rounded-lg p-2 border border-gray-300">
        <p className="text-xs font-semibold mb-1" style={{ color: chartColors.expense }}>{date}</p>
        <p className="text-sm text-gray-600">
          Total expenses: <span className="font-medium text-gray-900">{formatExpenseAmount.format(amount)}</span>
        </p>
        <ul className="mt-2 space-y-1 border-t border-gray-200 pt-2 text-xs text-gray-600">
          {entries.map((entry, index) => (
            <li key={entry.id ?? index} className="flex justify-between gap-4">
              <span className="min-w-0 max-w-40 wrap-break-word">{entry.category || `Entry ${index + 1}`}</span>
              <span className="shrink-0 font-medium text-gray-900">{formatExpenseAmount.format(entry.amount)}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  return <div className="bg-white">
       <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="expense-chart-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={chartColors.expense} stopOpacity={0.32}/>
                <stop offset="95%" stopColor={chartColors.expense} stopOpacity={0.02}/>
            </linearGradient>
          </defs>

          <CartesianGrid stroke="none"/>

          <XAxis dataKey="date" tick={{ fontSize: 12, fill: chartColors.axis }} stroke="none"/>
          <YAxis tick={{ fontSize: 12, fill: chartColors.axis }} stroke="none"/>
          <Tooltip content={renderTooltip} />

          <Area type="monotone" dataKey="amount" stroke={chartColors.expense} fill="url(#expense-chart-gradient)" strokeWidth={3} dot={{ r: 3, fill: chartColors.expense, stroke: '#fff' }} />

        </AreaChart>
       </ResponsiveContainer>
  </div>;
}

export default CustomLineChart
