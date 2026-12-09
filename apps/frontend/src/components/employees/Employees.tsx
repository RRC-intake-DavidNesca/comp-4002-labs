import { Show } from "@clerk/react";
import { useDepartments } from "../../hooks/useDepartments";
import { AddEmployeeForm } from "../add-employee-form/AddEmployeeForm";
import { SignInPrompt } from "../sign-in-prompt/SignInPrompt";
import "./Employees.css";

export function Employees() {
  const { departments, error, isLoading, createEmployee } = useDepartments();

  return (
    <main className="employees-page">
      {isLoading && <p>Loading...</p>}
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
      <Show when="signed-out">
        <SignInPrompt message="Sign in to add an employee." />
      </Show>
      <Show when="signed-in">
        <AddEmployeeForm departments={departments} onAdd={createEmployee} />
      </Show>
    </main>
  );
}
