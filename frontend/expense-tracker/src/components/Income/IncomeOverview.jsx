import { LuPlus } from 'react-icons/lu';
import CustomBarChart from '../Charts/CustomBarChart';
import { chartColors } from '../Charts/chartColors';
import { prepareIncomeBarChartData } from '../../utils/helper';


const IncomeOverview = ({transactions, onAddIncome}) => {
    const chartData = prepareIncomeBarChartData(transactions);

  return <div className="card">
    <div className="flex items-center justify-between">
        <div className="">
            <h5 className="text-lg">Income Overview</h5>
            <p className="text-xs text-gray-500 mt-0.5">
              See your total income for each day
            </p>
        </div>
        <button className="add-btn" onClick={onAddIncome}>
            <LuPlus className="text-lg" />
            Add Income
        </button>
    </div>
    <div className="mt-10">
       <CustomBarChart data={chartData} xAxisKey="date" color={chartColors.income} />
    </div>

  </div>;
}

export default IncomeOverview
