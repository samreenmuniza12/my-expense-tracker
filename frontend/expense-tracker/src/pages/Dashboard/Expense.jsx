import { useCallback, useEffect, useRef, useState } from 'react'
import { useUserAuth } from '../../hooks/useUserAuth';
import DashboardLayOut from '../../components/layouts/DashboardLayOut';
import { API_PATHS } from '../../utils/apiPaths';
import axiosInstance from '../../utils/axiosinstance';
import toast from "react-hot-toast";
import Modal from '../../components/Modal';
import ExpenseOverview from '../../components/Expense/ExpenseOverview';
import AddExpenseForm from '../../components/Expense/AddExpenseForm';
import EditTransactionModal from '../../components/EditTransactionModal';
import ExpenseList from '../../components/Expense/ExpenseList';
import DeleteAlert from '../../components/DeleteAlert';


const Expense = () => {
 useUserAuth();

  const [expenseData, setExpenseData] = useState([]);
  const latestExpenseRequest = useRef(0);
  const [openDeleteAlert, setOpenDeleteAlert] = useState({
     show: false,
     data: null,
  });

  const [openAddExpenseModal, setOpenAddExpenseModal] = useState(false);
  const [isAddingExpense, setIsAddingExpense] = useState(false);
  const [addExpenseError, setAddExpenseError] = useState('');
  const addExpenseInFlight = useRef(false);
  const [expenseToEdit, setExpenseToEdit] = useState(null);
  
 //Get all Expense details
  const fetchExpenseDetails = useCallback(() => {
    const request = ++latestExpenseRequest.current;

    axiosInstance.get(API_PATHS.EXPENSE.GET_ALL_EXPENSE)
      .then(({ data }) => {
        if (request === latestExpenseRequest.current && data) setExpenseData(data);
      })
      .catch((error) => {
        console.error("Something went wrong please try again later ", error);
      });
  }, []);

  //Handle Add Expense
  const handleAddExpense = async (expense) => {
    if (addExpenseInFlight.current) return;

    addExpenseInFlight.current = true;
    setIsAddingExpense(true);
    setAddExpenseError('');

    try {
      await axiosInstance.post(API_PATHS.EXPENSE.ADD_EXPENSE, expense);

      setOpenAddExpenseModal(false);
      toast.success("Expense has been added successfully");
      fetchExpenseDetails();
    } catch (error) {
      setAddExpenseError(error.response?.data?.message || "Could not add expense. Please try again.");
    } finally {
      addExpenseInFlight.current = false;
      setIsAddingExpense(false);
    }
  };

  const handleExpenseSaved = (updatedExpense) => {
    setExpenseData((entries) => entries
      .map((entry) => entry._id === updatedExpense._id ? updatedExpense : entry)
      .sort((first, second) => new Date(second.date) - new Date(first.date)));
  };

  //Delete Expense
  const deleteExpense = async (id) => {
  try {
    await axiosInstance.delete(API_PATHS.EXPENSE.DELETE_EXPENSE(id));
    setOpenDeleteAlert({ show: false, data: null });
    toast.success("Expense details deleted successfully");
    fetchExpenseDetails();
  } catch(error) {
    console.log(
      "Error deleting Expense:",
      error.response?.data?.message || error.message
    );
  }
};  

//Handle for downloading expense details
const handleDownloadExpenseDetails = async () => {
    try {
      const response = await axiosInstance.get(
        API_PATHS.EXPENSE.DOWNLOAD_EXPENSE,
        {
          responseType: "blob",
        }
      );

      // Create a URL for the blob
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "expense_details.xlsx");
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading expense details:", error);
      toast.error("Failed to download expense details. Please try again.");
    }
  };

 
useEffect(() => {
   fetchExpenseDetails();
}, [fetchExpenseDetails]);
  
  
  return (
 <DashboardLayOut activeMenu="Expense">
    
      <div className="my-5 mx-auto">
        <div className="grid grid-cols-1 gap-6">
          <div className="">
            <ExpenseOverview
              transactions={expenseData}
              onExpenseIncome={() => {
                setAddExpenseError('');
                setOpenAddExpenseModal(true);
              }}
            />  
          </div>
          <ExpenseList
            transactions={expenseData}
            onEdit={setExpenseToEdit}
            onDelete={(id) => {
              setOpenDeleteAlert({ show: true, data: id });
            }}
            onDownload={handleDownloadExpenseDetails}
          />
        </div>

       <Modal
         isOpen={openAddExpenseModal}
         onClose={() => setOpenAddExpenseModal(false)}
         closeDisabled={isAddingExpense}
         title="Add Expense"
        >
        <AddExpenseForm onSave={handleAddExpense} isSaving={isAddingExpense} saveError={addExpenseError} />

        </Modal> 

        {expenseToEdit && (
          <EditTransactionModal
            key={expenseToEdit._id}
            type="expense"
            transaction={expenseToEdit}
            onClose={() => setExpenseToEdit(null)}
            onSaved={handleExpenseSaved}
          />
        )}

      <Modal
        isOpen={openDeleteAlert.show}
        onClose={() => setOpenDeleteAlert({ show: false, data: null })}
        title="Delete Expense"
      >
        <DeleteAlert
          content="Are you  sure you want to delete this Expense details?"
          onDelete={() => deleteExpense(openDeleteAlert.data)}
        />   
      </Modal>

      </div>
  </DashboardLayOut>    
  )
}

export default Expense
