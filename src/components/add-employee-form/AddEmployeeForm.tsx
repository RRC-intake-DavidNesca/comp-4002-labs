import { useState } from "react";
import type { FormEvent } from "react";
import type { Department } from "../../types/department";
import type { Employee } from "../../types/employee";
import "./AddEmployeeForm.css";

interface AddEmployeeFormProps {
  departments: Department[];
  onAdd: (employee: Employee, departmentName: string) => void;
}

export function AddEmployeeForm({ departments, onAdd }: AddEmployeeFormProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [departmentName, setDepartmentName] = useState(departments[0].name);
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    const cleanedFirstName = firstName.trim();

    if (cleanedFirstName.length < 3) {
      setMessage("First name must be at least 3 characters.");
      return;
    }

    const employee: Employee = { firstName: cleanedFirstName };

    if (lastName.trim() !== "") {
      employee.lastName = lastName.trim();
    }

    onAdd(employee, departmentName);
    setFirstName("");
    setLastName("");
    setDepartmentName(departments[0].name);
  }

  return (
    <form className="add-employee-form" onSubmit={handleSubmit}>
      <h2>Add an employee</h2>
      <label>
        First name
        <input
          type="text"
          value={firstName}
          onChange={(event) => setFirstName(event.target.value)}
        />
      </label>
      <label>
        Last name
        <input
          type="text"
          value={lastName}
          onChange={(event) => setLastName(event.target.value)}
        />
      </label>
      <label>
        Department
        <select
          value={departmentName}
          onChange={(event) => setDepartmentName(event.target.value)}
        >
          {departments.map((department) => (
            <option key={department.name} value={department.name}>
              {department.name}
            </option>
          ))}
        </select>
      </label>
      <button type="submit">Add employee</button>
      {message !== "" && <p className="message">{message}</p>}
    </form>
  );
}
