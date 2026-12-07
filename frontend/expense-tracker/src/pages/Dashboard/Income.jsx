import { useCallback, useEffect, useRef, useState } from 'react'
import DashboardLayOut from '../../components/layouts/DashboardLayOut'
import IncomeOverview from '../../components/Income/IncomeOverview'
import axiosInstance from '../../utils/axiosinstance'
import { API_PATHS } from '../../utils/apiPaths'
import Modal from '../../components/Modal'
import AddIncomeForm from '../../components/Income/AddIncomeForm'
import EditTransactionModal from '../../components/EditTransactionModal'
import toast from "react-hot-toast";
import IncomeList from '../../components/Income/IncomeList'
import DeleteAlert from '../../components/DeleteAlert'
import { useUserAuth } from '../../hooks/useUserAuth';



const Income = () => {
useUserAuth();

  const [incomeData, setIncomeData] = useState([]);
  const latestIncomeRequest = useRef(0);
  const [openDeleteAlert, setOpenDeleteAlert] = useState({
     show: false,
     data: null,
  });

  const [openAddIncomeModal, setOpenAddIncomeModal] = useState(false);
  const [isAddingIncome, setIsAddingIncome] = useState(false);
  const [addIncomeError, setAddIncomeError] = useState('');
  const addIncomeInFlight = useRef(false);
  const [incomeToEdit, setIncomeToEdit] = useState(null);

  //Get all income details
  const fetchIncomeDetails = useCallback(() => {
    const request = ++latestIncomeRequest.current;

    axiosInstance.get(API_PATHS.INCOME.GET_ALL_INCOME)
      .then(({ data }) => {
        if (request === latestIncomeRequest.current && data) setIncomeData(data);
      })
      .catch((error) => {
        console.error("Something went wrong please try again later ", error);
      });
  }, []);

  //Handle Add Income
  const handleAddIncome = async (income) => {
    if (addIncomeInFlight.current) return;

    addIncomeInFlight.current = true;
    setIsAddingIncome(true);
    setAddIncomeError('');

    try {
      await axiosInstance.post(API_PATHS.INCOME.ADD_INCOME, income);

      setOpenAddIncomeModal(false);
      toast.success("Income has been added successfully");
      fetchIncomeDetails();
    } catch (error) {
      setAddIncomeError(error.response?.data?.message || "Could not add income. Please try again.");
    } finally {
      addIncomeInFlight.current = false;
      setIsAddingIncome(false);
    }
  };

  const handleIncomeSaved = (updatedIncome) => {
    setIncomeData((entries) => entries
      .map((entry) => entry._id === updatedIncome._id ? updatedIncome : entry)
      .sort((first, second) => new Date(second.date) - new Date(first.date)));
  };

  //Delete Income
  const deleteIncome = async (id) => {
  try {
    await axiosInstance.delete(API_PATHS.INCOME.DELETE_INCOME(id));
    setOpenDeleteAlert({ show: false, data: null });
    toast.success("Income details deleted successfully");
    fetchIncomeDetails();
  } catch(error) {
    console.log(
      "Error deleting income:",
      error.response?.data?.message || error.message
    );
  }
};

  //handle download income details
  const handleDownloadIncomeDetails = async () => {
      try {
        const response = await axiosInstance.get(
          API_PATHS.INCOME.DOWNLOAD_INCOME,
          {
            responseType: "blob",
          }
        );

        // Create a URL for the blob
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", "income_details.xlsx");
        document.body.appendChild(link);
        link.click();
        link.parentNode.removeChild(link);
        window.URL.revokeObjectURL(url);
      } catch (error) {
        console.error("Error downloading income details:", error);
        toast.error("Failed to download income details. Please try again.");
      }    
  };

  useEffect(() => {
    fetchIncomeDetails();
  }, [fetchIncomeDetails]);

  return (
    <DashboardLayOut activeMenu="Income">
    
      <div className="my-5 mx-auto">
        <div className="grid grid-cols-1 gap-6">
          <div className="">
            <IncomeOverview
              transactions={incomeData}
              onAddIncome={() => {
                setAddIncomeError('');
                setOpenAddIncomeModal(true);
              }}
            />  
          </div>
           <IncomeList
              transactions={incomeData}
              onEdit={setIncomeToEdit}
              onDelete={(id) => {
                setOpenDeleteAlert({ show: true, data: id });
              }}
              onDownload={handleDownloadIncomeDetails}
            />  
        </div>
        <Modal
           isOpen={openAddIncomeModal}
           onClose={() => setOpenAddIncomeModal(false)}
           closeDisabled={isAddingIncome}
           title="Add Income"
        >
        <AddIncomeForm onSave={handleAddIncome} isSaving={isAddingIncome} saveError={addIncomeError} />
        </Modal> 

        {incomeToEdit && (
          <EditTransactionModal
            key={incomeToEdit._id}
            type="income"
            transaction={incomeToEdit}
            onClose={() => setIncomeToEdit(null)}
            onSaved={handleIncomeSaved}
          />
        )}

      <Modal
        isOpen={openDeleteAlert.show}
        onClose={() => setOpenDeleteAlert({ show: false, data: null })}
        title="Delete Income"
      >
        <DeleteAlert
          content="Are you  sure you want to delete this income details?"
          onDelete={() => deleteIncome(openDeleteAlert.data)}
        />   
      </Modal>
      </div>
    </DashboardLayOut>    
  )
}

export default Income
