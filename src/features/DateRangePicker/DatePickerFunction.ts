export const _getFirstDayOfMonth = (month: number, year: number) => {
  // Create a date object for the first day of the month
  const firstDay = new Date(year, month - 1, 1);

  // Get the number corresponding to the first day of the month (Sunday = 0, Monday = 1, etc.)
  const firstDayOfWeek = firstDay.getDay();

  // Get the number of days in the month
  const lastDay = new Date(year, month, 0);
  const daysInMonth = lastDay.getDate();

  return {
    firstDayOfWeek,
    daysInMonth,
  };
};

// export const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export const DAYS = ["S", "M", "T", "W", "T", "F", "S"];

export const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const MONTHS_DISPLAY = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "June",
  "July",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
