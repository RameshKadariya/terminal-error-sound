// Error patterns to detect in terminal output
export const ERROR_PATTERNS = [
  /command not found/i,
  /not recognized/i,
  /no such file or directory/i,
  /error:/i,
  /fatal:/i,
  /failed/i,
  /exception/i,
  /undefined is not/i,
  /cannot find/i,
  /permission denied/i,
  /syntax error/i,
  /invalid/i,
];

export function isErrorOutput(text: string): boolean {
  return ERROR_PATTERNS.some(pattern => pattern.test(text));
}
