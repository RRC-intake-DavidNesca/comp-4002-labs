import { useState } from "react";
import departmentData from "../../data/departments";
import type { Employee } from "../../types/employee";
import { AddEmployeeForm } from "../add-employee-form/AddEmployeeForm";
import "./Employees.css";

export function Employees() {
  const [departments, setDepartments] = useState(departmentData);

  function handleAdd(employee: Employee, departmentName: string) {
    setDepartments(departments.map((department) => {
      if (department.name !== departmentName) {
        return department;
      }

      return {
        ...department,
        employees: [...department.employees, employee]
      };
    }));
  }

  return (
    <main className="employees-page">
      {departments.map((department) => (
        <section key={department.name}>
          <h2>{department.name}</h2>
          <ul>
            {department.employees.map((employee) => (
              <li key={`${department.name}-${employee.firstName}-${employee.lastName ?? ""}`}>
                {employee.firstName} {employee.lastName}
              </li>
            ))}
          </ul>
        </section>
      ))}
      <AddEmployeeForm departments={departments} onAdd={handleAdd} />
    </main>
  );
}
