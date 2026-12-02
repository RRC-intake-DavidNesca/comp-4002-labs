import prisma from "../../../../prisma/client";
import type { Employee } from "@shared/types/employee";
import type { Role } from "@shared/types/role";

type RoleRecord = {
  id: number;
  title: string;
  employee: { firstName: string; lastName: string | null } | null;
};

function toRole(role: RoleRecord): Role {
  return {
    id: role.id,
    title: role.title,
    employee: role.employee
      ? { firstName: role.employee.firstName, lastName: role.employee.lastName ?? undefined }
      : undefined
  };
}

export async function fetchRoles(): Promise<Role[]> {
  const roles = await prisma.role.findMany({
    include: { employee: true },
    orderBy: { id: "asc" }
  });

  return roles.map(toRole);
}

export async function createRole(title: string, employee: Employee): Promise<Role> {
  const role = await prisma.role.create({
    data: {
      title,
      employee: { create: employee }
    },
    include: { employee: true }
  });

  return toRole(role);
}

export async function updateRole(role: Role): Promise<Role> {
  const updatedRole = await prisma.role.update({
    where: { id: role.id },
    data: {
      title: role.title,
      employee: role.employee ? { create: role.employee } : { disconnect: true }
    },
    include: { employee: true }
  });

  return toRole(updatedRole);
}

export async function deleteRole(roleId: number): Promise<void> {
  await prisma.role.delete({ where: { id: roleId } });
}
