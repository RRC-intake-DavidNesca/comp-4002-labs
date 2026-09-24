import departmentData from "../../data/departments";
import "./Employees.css";

export function Employees() {
  return (
    <main className="employees-page">
      {departmentData.map((department) => (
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
    </main>
  );
}
