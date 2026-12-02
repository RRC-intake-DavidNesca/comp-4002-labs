import departmentData from "../../../data/departments";
import type { Department } from "@shared/types/department";
import type { Employee } from "@shared/types/employee";

let departments: Department[] = departmentData;

export async function fetchDepartments(): Promise<Department[]> {
  return departments;
}

export async function createEmployee(departmentName: string, employee: Employee): Promise<Employee> {
  const foundDepartment = departments.find((department) => department.name === departmentName);

  if (!foundDepartment) {
    throw new Error(`Failed to find department ${departmentName}`);
  }

  departments = departments.map((department) => {
    if (department.name !== departmentName) {
      return department;
    }

    return {
      ...department,
      employees: [...department.employees, employee]
    };
  });

  return employee;
}
