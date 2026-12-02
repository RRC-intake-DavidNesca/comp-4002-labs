import { useState } from "react";
import type { ValidationResult } from "../types/validation";

export function useFormInput() {
  const [value, setValue] = useState("");
  const [messages, setMessages] = useState<string[]>([]);

  function validate(validator: (input: string) => ValidationResult): ValidationResult {
    const validation = validator(value);
    setMessages(validation.errors);
    return validation;
  }

  return {
    value,
    setValue,
    messages,
    validate
  };
}
