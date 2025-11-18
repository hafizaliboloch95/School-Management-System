/**
 * A simple utility function to simulate network latency.
 * @param ms The number of milliseconds to wait.
 * @returns A promise that resolves after the specified delay.
 */
export const delay = (ms: number): Promise<void> => new Promise(res => setTimeout(res, ms));