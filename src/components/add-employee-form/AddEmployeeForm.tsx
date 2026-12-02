import { useState } from "react";
import type { FormEvent } from "react";
import { useFormInput } from "../../hooks/useFormInput";
import * as EmployeeService from "../../services/employeeService";
import type { Department } from "../../types/department";
import type { ValidationResult } from "../../types/validation";
import "./AddEmployeeForm.css";

interface AddEmployeeFormProps {
  departments: Department[];
  onAdd: (firstName: string, lastName: string, departmentName: string) => Promise<ValidationResult>;
}

export function AddEmployeeForm({ departments, onAdd }: AddEmployeeFormProps) {
  const firstName = useFormInput();
  const lastName = useFormInput();
  const departmentName = useFormInput();
  const [formMessages, setFormMessages] = useState<string[]>([]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormMessages([]);

    const firstNameResult = firstName.validate(EmployeeService.validateFirstName);
    const departmentResult = departmentName.validate(EmployeeService.validateDepartment);

    if (!firstNameResult.isValid || !departmentResult.isValid) {
      return;
    }

    const result = await onAdd(firstName.value, lastName.value, departmentName.value);

    if (!result.isValid) {
      setFormMessages(result.errors);
      return;
    }

    firstName.setValue("");
    lastName.setValue("");
    departmentName.setValue("");
  }

  return (
    <form className="add-employee-form" onSubmit={handleSubmit}>
      <h2>Add an employee</h2>
      <label>
        First name
        <input
          type="text"
          value={firstName.value}
          onChange={(event) => firstName.setValue(event.target.value)}
        />
      </label>
      {firstName.messages.map((message) => (
        <p className="message" key={message}>{message}</p>
      ))}
      <label>
        Last name
        <input
          type="text"
          value={lastName.value}
          onChange={(event) => lastName.setValue(event.target.value)}
        />
      </label>
      <label>
        Department
        <select
          value={departmentName.value}
          onChange={(event) => departmentName.setValue(event.target.value)}
        >
          <option value="">-- Select Department --</option>
          {departments.map((department) => (
            <option key={department.name} value={department.name}>
              {department.name}
            </option>
          ))}
        </select>
      </label>
      {departmentName.messages.map((message) => (
        <p className="message" key={message}>{message}</p>
      ))}
      <button type="submit">Add employee</button>
      {formMessages.map((message) => (
        <p className="message" key={message}>{message}</p>
      ))}
    </form>
  );
}
