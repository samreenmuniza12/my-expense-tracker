import { useState } from 'react';
import toast from 'react-hot-toast';
import Input from '../Inputs/Input';
import TransactionIconPicker from '../TransactionIconPicker';
import { validateAmount } from '../../utils/helper';

const AddExpenseForm = ({ initialValues, onSave, submitLabel = 'Add Expense', isSaving = false, saveError }) => {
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

    const handleFormKeyDown = (event) => {
      if (event.key === 'Enter' && event.target instanceof HTMLInputElement && !event.nativeEvent.isComposing) {
        event.preventDefault();
        if (!isSaving) event.currentTarget.requestSubmit();
      }
    };

    return (
      <form onSubmit={handleSubmit} onKeyDown={handleFormKeyDown}>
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
    );
}

export default AddExpenseForm
