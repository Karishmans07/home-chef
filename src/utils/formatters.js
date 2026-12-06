/**
 * Format a numeric amount in Indian Rupees (INR).
 * @param {number} amount
 * @returns {string}
 */
export function formatINR(amount) {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);
}

/**
 * Format an ISO date string into a readable editorial date.
 * @param {string} isoDate
 * @returns {string}
 */
export function formatDate(isoDate) {
  if (!isoDate) return '';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

/**
 * Format a timestamp with time for order tracking logs.
 * @param {string} isoDate
 * @returns {string}
 */
export function formatDateTime(isoDate) {
  if (!isoDate) return '';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

/**
 * Generate a mock order number for demo orders.
 * @returns {string}
 */
export function generateOrderNumber() {
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `HC-2026-${suffix}`;
}
