/**
 * Clamp numeric input strings to non-negative values while preserving empty string ('').
 */
export const sanitizeNonNegativeNumber = (rawValue) => {
         if (rawValue === '' || rawValue === null || rawValue === undefined) {
                  return '';
         }
         const cleaned = String(rawValue).replace(/-/g, '');
         if (cleaned === '') return '';
         const num = Number(cleaned);
         if (Number.isNaN(num)) return '';
         return num < 0 ? '0' : cleaned;
};

/**
 * Prevent typing '-', 'e', 'E', '+' or pressing ArrowDown below 0 in non-negative number inputs.
 */
export const preventNegativeNumberKeys = (e) => {
         if (['-', 'e', 'E', '+'].includes(e.key)) {
                  e.preventDefault();
                  return;
         }
         if (e.key === 'ArrowDown') {
                  const current = Number(e.currentTarget.value || 0);
                  if (current <= 0) {
                           e.preventDefault();
                  }
         }
};

/**
 * Blur focused number inputs on mouse-wheel scroll so scrolling modals never alters prices.
 */
export const preventWheelNumberChange = (e) => {
         e.currentTarget.blur();
};
