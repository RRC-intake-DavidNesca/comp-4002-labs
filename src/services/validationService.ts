import type { ValidationResult } from "../types/validation";

export function validateFirstName(firstName: string): ValidationResult {
  const errors: string[] = [];

  if (firstName.trim().length < 3) {
    errors.push("First name must be at least 3 characters.");
  }

  return { isValid: errors.length === 0, errors };
}
