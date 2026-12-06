import { useState } from 'react';
import toast from 'react-hot-toast';
import AddIncomeForm from './Income/AddIncomeForm';
import AddExpenseForm from './Expense/AddExpenseForm';
import Modal from './Modal';
import axiosInstance from '../utils/axiosinstance';
import { API_PATHS } from '../utils/apiPaths';

const editOptions = {
  income: { Form: AddIncomeForm, label: 'Income', updatePath: API_PATHS.INCOME.UPDATE_INCOME },
  expense: { Form: AddExpenseForm, label: 'Expense', updatePath: API_PATHS.EXPENSE.UPDATE_EXPENSE },
};

const EditTransactionModal = ({ type, transaction, onClose, onSaved }) => {
  const { Form, label, updatePath } = editOptions[type];
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (values) => {
    if (isSaving) return;
    setIsSaving(true);

    try {
      const { data } = await axiosInstance.put(updatePath(transaction._id), {
        ...values,
        amount: Number(values.amount),
      });
      onSaved(data);
      onClose();
      toast.success(`${label} updated`);
    } catch (error) {
      toast.error(error.response?.data?.message || `Could not update ${type}. Please try again.`);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Modal isOpen title={`Edit ${label}`} onClose={() => { if (!isSaving) onClose(); }}>
      <Form
        initialValues={transaction}
        onSave={handleSave}
        submitLabel="Save Changes"
        isSaving={isSaving}
      />
    </Modal>
  );
};

export default EditTransactionModal;
