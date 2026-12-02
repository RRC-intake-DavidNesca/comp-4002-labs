import "dotenv/config";
import prisma from "./client";
import { departmentSeedData, roleSeedData } from "./seedData";

async function main(): Promise<void> {
  await prisma.role.deleteMany();
  await prisma.employee.deleteMany();
  await prisma.department.deleteMany();

  for (const department of departmentSeedData) {
    await prisma.department.create({
      data: {
        name: department.name,
        employees: { create: department.employees }
      }
    });
  }

  for (const role of roleSeedData) {
    await prisma.role.create({
      data: {
        title: role.title,
        employee: role.employee ? { create: role.employee } : undefined
      }
    });
  }

  console.log(`Seeded ${await prisma.department.count()} departments, ${await prisma.employee.count()} employees and ${await prisma.role.count()} roles.`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
