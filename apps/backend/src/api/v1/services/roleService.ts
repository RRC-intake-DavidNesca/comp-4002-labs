import * as RoleRepo from "../repositories/roleRepo";
import type { ExtendedError } from "../middleware/errorHandler";
import type { Employee } from "@shared/types/employee";
import type { Role } from "@shared/types/role";

export async function fetchRoles(): Promise<Role[]> {
  return RoleRepo.fetchRoles();
}

export async function createRole(title: string, employee: Employee): Promise<Role> {
  const roleTitle = title.trim();
  const roles = await RoleRepo.fetchRoles();
  const matchingRoles = roles.filter((role) => role.title.toLowerCase() === roleTitle.toLowerCase());
  const vacantRole = matchingRoles.find((role) => !role.employee);

  if (matchingRoles.length > 0 && !vacantRole) {
    const error: ExtendedError = new Error("That role is already filled.");
    error.statusCode = 400;
    error.code = "ROLE_FILLED";
    throw error;
  }

  const newEmployee: Employee = { firstName: employee.firstName.trim() };

  if (employee.lastName && employee.lastName.trim() !== "") {
    newEmployee.lastName = employee.lastName.trim();
  }

  if (vacantRole) {
    return RoleRepo.updateRole({ ...vacantRole, employee: newEmployee });
  }

  return RoleRepo.createRole(roleTitle, newEmployee);
}
