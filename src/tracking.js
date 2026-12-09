/**
 * Sends an analytics event to the data layer.
 * @param {string} event
 * @param {Record<string, unknown>} [properties]
 */
export function track(event, properties = {}) {
  window.dataLayer ??= [];
  window.dataLayer.push({ event, ...properties });
}
