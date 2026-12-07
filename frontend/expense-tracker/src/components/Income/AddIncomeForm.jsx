import { useState } from 'react'
import Input from "../Inputs/Input"
import TransactionIconPicker from '../TransactionIconPicker'
import toast from 'react-hot-toast'
import { validateAmount } from '../../utils/helper'

const AddIncomeForm = ({ initialValues, onSave, submitLabel = 'Add Income', isSaving = false, saveError }) => {
    const [income, setIncome] = useState({
        source: initialValues?.source ?? "",
        amount: String(initialValues?.amount ?? ""),
        date: initialValues?.date?.slice(0, 10) ?? "",
        icon: initialValues?.icon ?? "",
    });

    const handleChange = (key, value) => setIncome({...income, [key]: value });

    const handleSubmit = (event) => {
      event.preventDefault();
      if (isSaving) return;

      const { source, amount, date } = income;
      if (!source.trim()) {
        toast.error("Source is required");
        return;
      }
      if (!validateAmount(amount)) {
        toast.error("Amount should be a valid number greater than 0");
        return;
      }
      if (!date) {
        toast.error("Date is required");
        return;
      }
      onSave(income);
    };

    const handleFormKeyDown = (event) => {
      if (event.key === 'Enter' && event.target instanceof HTMLInputElement && !event.nativeEvent.isComposing) {
        event.preventDefault();
        if (!isSaving) event.currentTarget.requestSubmit();
      }
    };

  return (
    <form onSubmit={handleSubmit} onKeyDown={handleFormKeyDown}>
      <TransactionIconPicker
        icon={income.icon}
        onSelect={(selectedIcon) => handleChange("icon", selectedIcon)}
      />  


        <Input
           value={income.source}
           onChange={({ target }) => handleChange("source", target.value)}
           label="Income Source"
           placeholder="Freelance, Salary, etc"
           type="text"
        />
        <Input
           value={income.amount}
           onChange={({ target }) => handleChange("amount", target.value)} 
           label="Amount"
           placeholder=""
           type="text"
           inputMode="decimal"
         />
        <Input
           value={income.date}
           onChange={({ target }) => handleChange("date", target.value)} 
           label="Date"
           placeholder=""
           type="date"
         />
         {saveError && <p role="alert" className="mt-3 text-sm text-red-600">{saveError}</p>}
         <div className="flex justify-end mt-6">
            <button
                type="submit"
                className="add-btn add-btn-fill disabled:cursor-wait disabled:opacity-70"
                aria-busy={isSaving}
                disabled={isSaving}
            >
                {isSaving && (
                    <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent motion-reduce:animate-none" />
                )}
                {isSaving ? "Saving…" : submitLabel}
            </button>    
        </div>                         
    </form>
  )
}

export default AddIncomeForm
