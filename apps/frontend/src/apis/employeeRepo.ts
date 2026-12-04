import type { Department } from "@shared/types/department";
import type { Employee } from "@shared/types/employee";

type DepartmentsResponseJSON = { message: string; data: Department[] };
type EmployeeResponseJSON = { message: string; data: Employee };

const BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/api/v1`;

export async function fetchDepartments(): Promise<Department[]> {
  const departmentResponse: Response = await fetch(`${BASE_URL}/departments`);

  if (!departmentResponse.ok) {
    throw new Error("Failed to fetch departments");
  }

  const json: DepartmentsResponseJSON = await departmentResponse.json();
  return json.data;
}

export async function createEmployee(
  departmentName: string,
  employee: Employee,
  sessionToken: string
): Promise<Employee> {
  const createResponse: Response = await fetch(`${BASE_URL}/employees`, {
    method: "POST",
    body: JSON.stringify({ departmentName, employee }),
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${sessionToken}`
    }
  });

  if (!createResponse.ok) {
    throw new Error(`Failed to add employee to ${departmentName}`);
  }

  const json: EmployeeResponseJSON = await createResponse.json();
  return json.data;
}
