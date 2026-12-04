import * as RoleRepo from "../apis/roleRepo";
import * as ValidationService from "./validationService";
import type { Employee } from "@shared/types/employee";
import type { Role } from "@shared/types/role";
import type { ValidationResult } from "../types/validation";

export async function fetchRoles() {
  const roles = await RoleRepo.fetchRoles();
  return roles;
}

export async function createRole(
  firstName: string,
  lastName: string,
  title: string,
  sessionToken: string
): Promise<ValidationResult> {
  const roles = await RoleRepo.fetchRoles();
  const errors = [
    ...ValidationService.validateFirstName(firstName).errors,
    ...validateRole(title, roles).errors
  ];

  if (errors.length > 0) {
    return { isValid: false, errors };
  }

  const employee: Employee = { firstName: firstName.trim() };

  if (lastName.trim() !== "") {
    employee.lastName = lastName.trim();
  }

  await RoleRepo.createRole(title.trim(), employee, sessionToken);
  return { isValid: true, errors: [] };
}

export function validateRole(title: string, roles: Role[]): ValidationResult {
  const errors: string[] = [];
  const roleTitle = title.trim().toLowerCase();
  const matchingRoles = roles.filter((role) => role.title.toLowerCase() === roleTitle);

  if (roleTitle === "") {
    errors.push("Role is required.");
  } else if (matchingRoles.length > 0 && matchingRoles.every((role) => role.employee !== undefined)) {
    errors.push("That role is already filled.");
  }

  return { isValid: errors.length === 0, errors };
}
