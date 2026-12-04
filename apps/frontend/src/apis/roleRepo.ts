import type { Employee } from "@shared/types/employee";
import type { Role } from "@shared/types/role";

type RolesResponseJSON = { message: string; data: Role[] };
type RoleResponseJSON = { message: string; data: Role };

const BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/api/v1`;

export async function fetchRoles(): Promise<Role[]> {
  const roleResponse: Response = await fetch(`${BASE_URL}/roles`);

  if (!roleResponse.ok) {
    throw new Error("Failed to fetch roles");
  }

  const json: RolesResponseJSON = await roleResponse.json();
  return json.data;
}

export async function createRole(title: string, employee: Employee, sessionToken: string): Promise<Role> {
  const createResponse: Response = await fetch(`${BASE_URL}/roles`, {
    method: "POST",
    body: JSON.stringify({ title, employee }),
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${sessionToken}`
    }
  });

  if (!createResponse.ok) {
    throw new Error(`Failed to add a person to ${title}`);
  }

  const json: RoleResponseJSON = await createResponse.json();
  return json.data;
}
