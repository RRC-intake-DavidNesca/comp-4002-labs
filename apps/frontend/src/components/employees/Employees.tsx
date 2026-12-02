import { useDepartments } from "../../hooks/useDepartments";
import { AddEmployeeForm } from "../add-employee-form/AddEmployeeForm";
import "./Employees.css";

export function Employees() {
  const { departments, error, createEmployee } = useDepartments();

  return (
    <main className="employees-page">
      {error && <p>Something went wrong: {error}</p>}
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
      <AddEmployeeForm departments={departments} onAdd={createEmployee} />
    </main>
  );
}
