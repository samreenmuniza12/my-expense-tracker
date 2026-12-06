import { useState } from 'react';
import toast from 'react-hot-toast';
import Input from '../Inputs/Input';
import TransactionIconPicker from '../TransactionIconPicker';
import { validateAmount } from '../../utils/helper';

const AddExpenseForm = ({ initialValues, onSave, submitLabel = 'Add Expense', isSaving = false }) => {
    const [expense, setExpense] = useState({
        category: initialValues?.category ?? "",
        amount: String(initialValues?.amount ?? ""),
        date: initialValues?.date?.slice(0, 10) ?? "",
        icon: initialValues?.icon ?? "",
    });

    const handleChange = (key, value) => setExpense({ ...expense, [key]: value });

    const handleSubmit = (event) => {
      event.preventDefault();
      if (isSaving) return;

      const { category, amount, date } = expense;
      if (!category.trim()) {
        toast.error("Category is required");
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
      onSave(expense);
    };

    return (
      <form onSubmit={handleSubmit}>
        <TransactionIconPicker
          icon={expense.icon}
          onSelect={(selectedIcon) => handleChange("icon", selectedIcon)}
        />
        <Input
          value={expense.category}
          onChange={({ target }) => handleChange("category", target.value)}
          label="Category"
          placeholder="Rent, Groceries, etc"
          type="text"
        />
        <Input
          value={expense.amount}
          onChange={({ target }) => handleChange("amount", target.value)}
          label="Amount"
          placeholder=""
          type="text"
          inputMode="decimal"
        />
        <Input
          value={expense.date}
          onChange={({ target }) => handleChange("date", target.value)}
          label="Date"
          placeholder=""
          type="date"
        />
        <div className="flex justify-end mt-6">
          <button
            type="submit"
            className="add-btn add-btn-fill disabled:cursor-wait disabled:opacity-70"
            disabled={isSaving}
          >
            {isSaving ? "Saving…" : submitLabel}
          </button>
        </div>
      </form>
    );
}

export default AddExpenseForm