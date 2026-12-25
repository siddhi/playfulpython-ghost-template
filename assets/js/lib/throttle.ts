/**
 * A simple throttle function that ensures a function is not called more than once
 * in a specified time period.
 *
 * @param {Function} func The function to throttle.
 * @param {number} delay The delay in milliseconds.
 * @returns {Function} A new function that can be called, but which will only
 * execute the original function at most once per `delay`.
 */
export default function throttle<T>(func: (...args: any[]) => void, delay: number): (...args: any[]) => void {
  let inThrottle;
  return function(...args) {
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), delay);
    }
  };
}
