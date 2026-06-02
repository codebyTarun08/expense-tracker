const pad = (value: number) => String(value).padStart(2, '0');

export const formatLocalDate = (date: Date) => {
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  return `${year}-${month}-${day}`;
};

export const getTodayString = () => formatLocalDate(new Date());

export const getNextJuneFirstString = () => {
  const today = new Date();
  const year = today.getMonth() >= 5 ? today.getFullYear() + 1 : today.getFullYear();
  return `${year}-06-01`;
};

export const getCurrentMonthReference = () => {
  const today = new Date();
  return {
    year: today.getFullYear(),
    month: today.getMonth(),
  };
};