export const formatAmount = (
  amount: number | bigint,
  options?: { [key: string]: string | number }
) => {
  const formatter = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    ...options,
  });
  return formatter.format(amount);
};
