import * as RoleRepo from "../apis/roleRepo";
import * as ValidationService from "./validationService";
import type { Employee } from "@shared/types/employee";
import type { ValidationResult } from "../types/validation";

export async function fetchRoles() {
  const roles = await RoleRepo.fetchRoles();
  return roles;
}

export async function createRole(
  firstName: string,
  lastName: string,
  title: string
): Promise<ValidationResult> {
  const errors = [
    ...ValidationService.validateFirstName(firstName).errors,
    ...validateRole(title).errors
  ];

  if (errors.length > 0) {
    return { isValid: false, errors };
  }

  const employee: Employee = { firstName: firstName.trim() };

  if (lastName.trim() !== "") {
    employee.lastName = lastName.trim();
  }

  const vacantRole = RoleRepo.fetchRoles().find(
    (role) => role.title.toLowerCase() === title.trim().toLowerCase() && !role.employee
  );

  if (vacantRole) {
    await RoleRepo.updateRole({ ...vacantRole, employee });
  } else {
    await RoleRepo.createRole(title.trim(), employee);
  }

  return { isValid: true, errors: [] };
}

export function validateRole(title: string): ValidationResult {
  const errors: string[] = [];
  const roleTitle = title.trim().toLowerCase();
  const matchingRoles = RoleRepo.fetchRoles().filter((role) => role.title.toLowerCase() === roleTitle);

  if (roleTitle === "") {
    errors.push("Role is required.");
  } else if (matchingRoles.length > 0 && matchingRoles.every((role) => role.employee !== undefined)) {
    errors.push("That role is already filled.");
  }

  return { isValid: errors.length === 0, errors };
}
