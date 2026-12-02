import * as EmployeeRepo from "../repositories/employeeRepo";
import type { ExtendedError } from "../middleware/errorHandler";
import type { Department } from "@shared/types/department";
import type { Employee } from "@shared/types/employee";

export async function fetchDepartments(): Promise<Department[]> {
  return EmployeeRepo.fetchDepartments();
}

export async function createEmployee(departmentName: string, employee: Employee): Promise<Employee> {
  const departments = await EmployeeRepo.fetchDepartments();

  if (!departments.some((department) => department.name === departmentName)) {
    const error: ExtendedError = new Error("Employee must be added to an existing department.");
    error.statusCode = 400;
    error.code = "DEPARTMENT_NOT_FOUND";
    throw error;
  }

  const newEmployee: Employee = { firstName: employee.firstName.trim() };

  if (employee.lastName && employee.lastName.trim() !== "") {
    newEmployee.lastName = employee.lastName.trim();
  }

  return EmployeeRepo.createEmployee(departmentName, newEmployee);
}
