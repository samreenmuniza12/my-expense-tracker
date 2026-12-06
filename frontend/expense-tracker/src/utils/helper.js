import moment from "moment";

export const validateAmount = (amount) => {
  const decimal = /^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
  const value = Number(amount);
  return decimal.test(amount.trim()) && Number.isFinite(value) && value > 0;
};

export const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
} 
export const getInitials = (name) => {
   if(!name) return "";
   const words = name.split("");
   let initials = "";

   for(let i =0; i < Math.min(words.length, 2); i++) {
    initials += words[i][0];
   }
   return initials.toUpperCase();
};

export const addThousandsSeperator = (num) => {
  
   if (num == null || isNaN(num))  return "";

   const [integerPart, fractionalPart] = num.toString().split(".");
   const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g,".");

   return fractionalPart
   ?`${formattedInteger}.${fractionalPart}`
   : formattedInteger;
};

export const prepareExpenseBarChartData = (data = []) => {
  const chartData = data.map((item) => ({
    month: moment(item?.date).format("MMM YYYY"),
    category: item?.category,
    amount: item?.amount 
  }));

  return chartData;
};

export const prepareIncomeBarChartData = (data = []) => {
  const incomeByDay = new Map();

  for (const { _id, date, amount, source } of data) {
    // The backend stores the date selected in the form at UTC midnight.
    const day = moment.utc(date, moment.ISO_8601, true);
    const value = Number(amount);
    if (!date || !day.isValid() || !Number.isFinite(value)) continue;

    const key = day.format("YYYY-MM-DD");
    if (!incomeByDay.has(key)) {
      incomeByDay.set(key, { date: day.format("DD MMM YYYY"), amount: 0, entries: [] });
    }

    const dailyIncome = incomeByDay.get(key);
    dailyIncome.amount += value;
    dailyIncome.entries.push({ id: _id, source, amount: value });
  }

  return [...incomeByDay.keys()].sort().map((key) => incomeByDay.get(key));
};

export const prepareExpenseLineChartData = (data = []) => {
  const sortedData = [...data].sort((a, b) => new Date(a.date) - new Date(b.date));
  const chartData = sortedData.map((item) => ({
    month: moment(item?.date).format("MMM YYYY"),
    amount: item?.amount,
    category: item?.category, 
  }));
  return chartData;    
}
