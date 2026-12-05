export const getCompletedYears = (startDate: string, today = new Date()) => {
  const [yearText, monthText, dayText] = startDate.split("-");
  const startYear = Number(yearText);
  const startMonth = Number(monthText);
  const startDay = Number(dayText);

  if (
    !Number.isInteger(startYear) ||
    !Number.isInteger(startMonth) ||
    !Number.isInteger(startDay) ||
    startMonth < 1 ||
    startMonth > 12 ||
    startDay < 1 ||
    startDay > new Date(Date.UTC(startYear, startMonth, 0)).getUTCDate()
  ) {
    throw new Error(`Invalid start date: ${startDate}`);
  }

  const currentYear = today.getUTCFullYear();
  const anniversary = Date.UTC(currentYear, startMonth - 1, startDay);
  const hasReachedAnniversary = today.getTime() >= anniversary;

  return Math.max(currentYear - startYear - (hasReachedAnniversary ? 0 : 1), 0);
};
