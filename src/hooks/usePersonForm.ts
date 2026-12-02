import { useState } from "react";
import type { FormEvent } from "react";
import { useFormInput } from "./useFormInput";
import * as ValidationService from "../services/validationService";
import type { ValidationResult } from "../types/validation";

export function usePersonForm(
  validateAssignment: (assignment: string) => ValidationResult,
  addPerson: (firstName: string, lastName: string, assignment: string) => Promise<ValidationResult>
) {
  const firstName = useFormInput();
  const lastName = useFormInput();
  const assignment = useFormInput();
  const [formMessages, setFormMessages] = useState<string[]>([]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormMessages([]);

    const firstNameResult = firstName.validate(ValidationService.validateFirstName);
    const assignmentResult = assignment.validate(validateAssignment);

    if (!firstNameResult.isValid || !assignmentResult.isValid) {
      return;
    }

    const result = await addPerson(firstName.value, lastName.value, assignment.value);

    if (!result.isValid) {
      setFormMessages(result.errors);
      return;
    }

    firstName.setValue("");
    lastName.setValue("");
    assignment.setValue("");
  }

  return {
    firstName,
    lastName,
    assignment,
    formMessages,
    handleSubmit
  };
}
