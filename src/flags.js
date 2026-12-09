/**
 * Reads a feature flag. Flags default to off.
 * @param {string} name
 * @returns {boolean}
 */
export const isFeatureEnabled = (name) => window.__FLAGS__?.[name] === true;
