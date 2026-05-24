export const formatPrice = (price: number) =>
  new Intl.NumberFormat("fa-IR").format(price);

export const formatCurrency = (price: number) =>
  `${formatPrice(price)} تومان`;
