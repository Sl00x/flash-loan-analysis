export const addDay = (timestamp: number, n: number) => {
  const timeDate = new Date(timestamp * 1000);
  return new Date(timeDate.getDate() + n * 24 * 60 * 60 * 1000).getTime();
};
