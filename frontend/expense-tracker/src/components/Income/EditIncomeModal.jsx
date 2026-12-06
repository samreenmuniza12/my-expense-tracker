import { useState } from 'react';
import toast from 'react-hot-toast';
import AddIncomeForm from './AddIncomeForm';
import Modal from '../Modal';
import axiosInstance from '../../utils/axiosinstance';
import { API_PATHS } from '../../utils/apiPaths';

const EditIncomeModal = ({ income, onClose, onSaved }) => {
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (values) => {
    if (isSaving) return;
    setIsSaving(true);

    try {
      const { data } = await axiosInstance.put(API_PATHS.INCOME.UPDATE_INCOME(income._id), {
        ...values,
        amount: Number(values.amount),
      });
      onSaved(data);
      onClose();
      toast.success('Income updated');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not update income. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Modal isOpen title="Edit Income" onClose={() => { if (!isSaving) onClose(); }}>
      <AddIncomeForm
        initialIncome={income}
        onSave={handleSave}
        submitLabel="Save Changes"
        isSaving={isSaving}
      />
    </Modal>
  );
};

export default EditIncomeModal;
