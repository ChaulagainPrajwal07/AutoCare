/**
 * Formatting utilities for dates, currency (NPR), and phone numbers.
 */

/**
 * Format a numeric amount as Nepalese Rupees (NPR)
 * @param {number} amount 
 * @returns {string} e.g. "NPR 1,500.00"
 */
function formatNPR(amount) {
  if (typeof amount !== 'number' || isNaN(amount)) return 'NPR 0.00';
  return `NPR ${amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

/**
 * Formats a Date object or ISO string to standard YYYY-MM-DD format
 * @param {Date|string} dateInput 
 * @returns {string}
 */
function formatDateISO(dateInput) {
  const d = new Date(dateInput);
  if (isNaN(d.getTime())) return '';
  return d.toISOString().split('T')[0];
}

/**
 * Formats a 10-digit Nepal mobile phone number
 * @param {string} phone 
 * @returns {string} e.g. "+977 9801234567"
 */
function formatNepalPhone(phone) {
  if (!phone) return '';
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('977') && digits.length === 12) {
    return `+${digits.slice(0, 3)} ${digits.slice(3)}`;
  }
  if (digits.length === 10) {
    return `+977 ${digits}`;
  }
  return phone;
}

module.exports = {
  formatNPR,
  formatDateISO,
  formatNepalPhone
};
