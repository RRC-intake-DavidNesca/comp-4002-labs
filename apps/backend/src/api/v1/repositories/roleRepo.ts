import roleData from "../../../data/roles";
import type { Employee } from "@shared/types/employee";
import type { Role } from "@shared/types/role";

let roles: Role[] = roleData;

export async function fetchRoles(): Promise<Role[]> {
  return roles;
}

export async function createRole(title: string, employee: Employee): Promise<Role> {
  const nextId = Math.max(0, ...roles.map((role) => role.id)) + 1;
  const role: Role = { id: nextId, title, employee };

  roles = [...roles, role];
  return role;
}

export async function updateRole(role: Role): Promise<Role> {
  if (!roles.some((existing) => existing.id === role.id)) {
    throw new Error(`Failed to update role with ${role.id}`);
  }

  roles = roles.map((existing) => (existing.id === role.id ? role : existing));
  return role;
}

export async function deleteRole(roleId: number): Promise<void> {
  if (!roles.some((role) => role.id === roleId)) {
    throw new Error(`Failed to delete role with ${roleId}`);
  }

  roles = roles.filter((role) => role.id !== roleId);
}
