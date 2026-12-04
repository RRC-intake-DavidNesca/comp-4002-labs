import * as EmployeeRepo from "../apis/employeeRepo";
import * as ValidationService from "./validationService";
import type { Department } from "@shared/types/department";
import type { Employee } from "@shared/types/employee";
import type { ValidationResult } from "../types/validation";

export async function fetchDepartments() {
  const departments = await EmployeeRepo.fetchDepartments();
  return departments;
}

export async function createEmployee(
  firstName: string,
  lastName: string,
  departmentName: string,
  sessionToken: string
): Promise<ValidationResult> {
  const departments = await EmployeeRepo.fetchDepartments();
  const errors = [
    ...ValidationService.validateFirstName(firstName).errors,
    ...validateDepartment(departmentName, departments).errors
  ];

  if (errors.length > 0) {
    return { isValid: false, errors };
  }

  const employee: Employee = { firstName: firstName.trim() };

  if (lastName.trim() !== "") {
    employee.lastName = lastName.trim();
  }

  await EmployeeRepo.createEmployee(departmentName, employee, sessionToken);
  return { isValid: true, errors: [] };
}

export function validateDepartment(departmentName: string, departments: Department[]): ValidationResult {
  const errors: string[] = [];

  if (!departments.some((department) => department.name === departmentName)) {
    errors.push("Employee must be added to an existing department.");
  }

  return { isValid: errors.length === 0, errors };
}
