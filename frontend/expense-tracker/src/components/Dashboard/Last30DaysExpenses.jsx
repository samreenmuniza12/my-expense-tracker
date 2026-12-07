import { prepareExpenseBarChartData } from "../../utils/helper";
import CustomBarChart from "../../components/Charts/CustomBarChart";
import { chartColors } from '../Charts/chartColors';

const Last30DaysExpenses = ({data}) => {

    const chartData = prepareExpenseBarChartData(data);
    
  return (
    <div className="card col-span-1">
      <div className="flex items-center justify-between">
        <h5 className="text-lg font-semibold mb-4">Last 30 Days Expenses</h5>
      </div>
      <CustomBarChart data={chartData} color={chartColors.expense} />
    </div>
  )
}

export default Last30DaysExpenses;
