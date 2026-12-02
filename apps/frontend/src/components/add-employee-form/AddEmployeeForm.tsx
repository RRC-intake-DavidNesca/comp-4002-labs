import { usePersonForm } from "../../hooks/usePersonForm";
import * as EmployeeService from "../../services/employeeService";
import type { Department } from "@shared/types/department";
import type { ValidationResult } from "../../types/validation";
import "./AddEmployeeForm.css";

interface AddEmployeeFormProps {
  departments: Department[];
  onAdd: (firstName: string, lastName: string, departmentName: string) => Promise<ValidationResult>;
}

export function AddEmployeeForm({ departments, onAdd }: AddEmployeeFormProps) {
  const {
    firstName,
    lastName,
    assignment: departmentName,
    formMessages,
    handleSubmit
  } = usePersonForm((value) => EmployeeService.validateDepartment(value, departments), onAdd);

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
