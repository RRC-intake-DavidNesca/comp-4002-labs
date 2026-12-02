import * as EmployeeRepo from "../apis/employeeRepo";
import type { Employee } from "../types/employee";
import type { ValidationResult } from "../types/validation";

export async function fetchDepartments() {
  const departments = await EmployeeRepo.fetchDepartments();
  return departments;
}

export async function createEmployee(
  firstName: string,
  lastName: string,
  departmentName: string
): Promise<ValidationResult> {
  const errors = [
    ...validateFirstName(firstName).errors,
    ...validateDepartment(departmentName).errors
  ];

  if (errors.length > 0) {
    return { isValid: false, errors };
  }

  const employee: Employee = { firstName: firstName.trim() };

  if (lastName.trim() !== "") {
    employee.lastName = lastName.trim();
  }

  await EmployeeRepo.createEmployee(departmentName, employee);
  return { isValid: true, errors: [] };
}

export function validateFirstName(firstName: string): ValidationResult {
  const errors: string[] = [];

  if (firstName.trim().length < 3) {
    errors.push("First name must be at least 3 characters.");
  }

  return { isValid: errors.length === 0, errors };
}

export function validateDepartment(departmentName: string): ValidationResult {
  const errors: string[] = [];
  const departments = EmployeeRepo.fetchDepartments();

  if (!departments.some((department) => department.name === departmentName)) {
    errors.push("Employee must be added to an existing department.");
  }

  return { isValid: errors.length === 0, errors };
}
