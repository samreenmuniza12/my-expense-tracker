import CustomPieChart from '../Charts/CustomPieChart'
import { incomeSourceColors } from '../Charts/chartColors';

const RecentIncomeWithChart = ({ data, totalIncome }) => {
  const chartData = data?.map((item, index) => ({
    name: item?.source,
    amount: item?.amount,
    fill: incomeSourceColors[index % incomeSourceColors.length],
  })) || [];
  return (
    <div className="card">
        <div className="flex items-center justify-between">
            <h5 className="text-lg">Last 60 Days Income</h5>
        </div>
        <CustomPieChart
          data={chartData}
          label="Total Income"
          totalAmount={`$${totalIncome}`}
          showTextAnchor
        />

    </div>
  )
}

export default RecentIncomeWithChart
