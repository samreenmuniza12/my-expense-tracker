import React, { useState, useEffect } from 'react'
import DashboardLayOut from '../../components/layouts/DashboardLayOut';
import { useUserAuth } from '../../hooks/useUserAuth';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../utils/axiosinstance';
import { API_PATHS } from '../../utils/apiPaths';
import InfoCard from '../../components/Cards/InfoCard';
import { LuHandCoins, LuWalletMinimal } from 'react-icons/lu';
import { IoMdCard } from 'react-icons/io';
import { addThousandsSeperator } from '../../utils/helper';
import RecentTransactions from '../../components/Dashboard/RecentTransactions';
import FinanceOverview from '../../components/Dashboard/FinanceOverview';
import ExpenseTransactions from '../../components/Dashboard/ExpenseTransactions';
import Last30DaysExpenses from '../../components/Dashboard/Last30DaysExpenses';
import RecentIncomeWithChart from '../../components/Dashboard/RecentIncomeWithChart';
import RecentIncome from '../../components/Dashboard/RecentIncome';
import EditTransactionModal from '../../components/EditTransactionModal';



const Home = () => {
useUserAuth();

const navigate = useNavigate();
const [dashboardData, setDashboardData] = useState(null);
const [loading, setLoading] = useState(false);
const [transactionToEdit, setTransactionToEdit] = useState(null);

const fetchDashboardData = async () => {
  if (loading) return;
  setLoading(true);

  try {
    const response = await axiosInstance.get(
      `${API_PATHS.DASHBOARD.GET_DATA}`
    );
    if (response.data) {
      setDashboardData(response.data);
    }
  } catch (error) {
    console.log("Something went wrong,", error);
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  fetchDashboardData();
  return () => {}
}, []);
return (
    <DashboardLayOut activeMenu="Dashboard">
    
    <div className="my-5 mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <InfoCard
          icon={<IoMdCard />}
          label="Total Balance"
          value={addThousandsSeperator(dashboardData?.totalBalance || 0)}
          color="bg-primary"
        />       
        <InfoCard
          icon={<LuWalletMinimal />}
          label="Total Income"
          value={addThousandsSeperator(dashboardData?.totalIncome || 0)}
          color="bg-orange-500"
        />        
            
        <InfoCard
          icon={<LuHandCoins />}
          label="Total Expense"
          value={addThousandsSeperator(dashboardData?.totalExpense || 0)}
          color="bg-red-500"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <RecentTransactions
          transactions={dashboardData?.recentTransactions}
          onSeeMore={() => navigate("/expense")}
          onEdit={setTransactionToEdit}
        />
        <FinanceOverview
          totalBalance={dashboardData?.totalBalance || 0}
          totalIncome={dashboardData?.totalIncome || 0}
          totalExpense={dashboardData?.totalExpense || 0}
        /> 
        <ExpenseTransactions
            transactions={dashboardData?.last30DaysExpenses?.transactions || []}
            onSeeMore={() => navigate("/expense")}
            onEdit={(expense) => setTransactionToEdit({ ...expense, type: "expense" })}
          />         
        <Last30DaysExpenses
          data={dashboardData?.last30DaysExpenses?.transactions || []} 
        />    
      <RecentIncomeWithChart
            data={dashboardData?.last60DaysIncome?.transactions?.slice(0, 4) || []}
            totalIncome={dashboardData?.totalIncome || 0}
          />
        <RecentIncome
          transactions={dashboardData?.last60DaysIncome?.transactions || []}
          onSeeMore={() => navigate("/income")}
          onEdit={(income) => setTransactionToEdit({ ...income, type: "income" })}
        />            
      </div>              
      {transactionToEdit && (
        <EditTransactionModal
          key={`${transactionToEdit.type}:${transactionToEdit._id}`}
          type={transactionToEdit.type}
          transaction={transactionToEdit}
          onClose={() => setTransactionToEdit(null)}
          onSaved={fetchDashboardData}
        />
      )}
    </div>
  

    </DashboardLayOut>
);
}

export default Home