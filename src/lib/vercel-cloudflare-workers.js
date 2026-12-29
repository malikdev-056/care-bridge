export const env = {};

export function waitUntil(promise) {
  promise.catch((error) => console.error("Background task failed", error));
}
