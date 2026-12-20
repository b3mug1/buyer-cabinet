const formatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/** Деньги храним в копейках целыми числами и переводим в рубли только для показа. */
export const formatMoney = (kopecks: number): string => formatter.format(kopecks / 100);
