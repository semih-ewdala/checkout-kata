const formatter = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });

/**
 * Formats an integer amount of pence as pounds, e.g. 1299 -> "£12.99".
 * @param {number} pence
 * @returns {string}
 */
export const formatPence = (pence) => formatter.format(pence / 100);
