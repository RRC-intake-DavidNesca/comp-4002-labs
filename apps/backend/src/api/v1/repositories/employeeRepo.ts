import prisma from "../../../../prisma/client";
import type { Department } from "@shared/types/department";
import type { Employee } from "@shared/types/employee";

export async function fetchDepartments(): Promise<Department[]> {
  const departments = await prisma.department.findMany({
    include: { employees: { orderBy: { id: "asc" } } },
    orderBy: { id: "asc" }
  });

  return departments.map((department) => ({
    name: department.name,
    employees: department.employees.map((employee) => ({
      firstName: employee.firstName,
      lastName: employee.lastName ?? undefined
    }))
  }));
}

export async function createEmployee(departmentName: string, employee: Employee): Promise<Employee> {
  const newEmployee = await prisma.employee.create({
    data: {
      firstName: employee.firstName,
      lastName: employee.lastName,
      department: { connect: { name: departmentName } }
    }
  });

  return {
    firstName: newEmployee.firstName,
    lastName: newEmployee.lastName ?? undefined
  };
}
