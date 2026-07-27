/**
 * Currency Formatter Utility
 */

export const formatCurrency = (amount, currencyCode = 'USD') => {
  const numericAmount = typeof amount === 'number' ? amount : parseFloat(amount) || 0;

  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currencyCode,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(numericAmount);
  } catch (error) {
    console.error('Currency formatting error:', error);
    return `$${numericAmount.toFixed(2)}`;
  }
};
