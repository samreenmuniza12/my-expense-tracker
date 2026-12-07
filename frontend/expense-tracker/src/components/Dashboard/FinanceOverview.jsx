import CustomPieChart from '../Charts/CustomPieChart';
import { chartColors } from '../Charts/chartColors';

const FinanceOverview = ({ totalBalance, totalIncome, totalExpense }) => {
  
  const balanceData = [
    { name: "Total Balance", amount: totalBalance, fill: chartColors.balance },
    { name: "Total Income", amount: totalIncome, fill: chartColors.income },
    { name: "Total Expense", amount: totalExpense, fill: chartColors.expense },
  ];
    
  return <div className="card"> 
      <div className="flex items-center justify-between mb-4">
        <h5 className="text-lg font-semibold">Financial Overview</h5>
      </div>
      <CustomPieChart
        data={balanceData}
        label="Total Balance"
        totalAmount={`$${totalBalance}`} 
        showTextAnchor
      />
    </div>;
}

export default FinanceOverview
