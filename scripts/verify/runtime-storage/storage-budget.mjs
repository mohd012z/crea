const validBytes = (n) => Number.isSafeInteger(n) && n >= 0;

/** Assess temporary storage for a caller-selected local task; never accesses disk. */
export function reviewStorageBudget({ freeBytes, inputCopyBytes, outputBytes, scratchBytes, reserveBytes }) {
  const estimates = [inputCopyBytes, outputBytes, scratchBytes, reserveBytes];
  if (![freeBytes, ...estimates].every((n) => n === null || validBytes(n))) {
    throw new TypeError("Byte counts must be nonnegative safe integers or null");
  }
  if ([freeBytes, ...estimates].includes(null)) {
    return { status: "unknown", requiredBytes: null, shortfallBytes: null };
  }
  const required = estimates.reduce((sum, n) => sum + BigInt(n), 0n);
  const free = BigInt(freeBytes);
  // Decimal strings preserve exact arithmetic in JSON, including sums above MAX_SAFE_INTEGER.
  return {
    status: free >= required ? "sufficient" : "insufficient",
    requiredBytes: required.toString(),
    shortfallBytes: (required > free ? required - free : 0n).toString(),
  };
}
