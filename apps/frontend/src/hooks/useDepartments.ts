import { useEffect, useState } from "react";
import * as EmployeeService from "../services/employeeService";
import type { Department } from "@shared/types/department";
import type { ValidationResult } from "../types/validation";

export function useDepartments() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    EmployeeService.fetchDepartments()
      .then((result) => setDepartments([...result]))
      .catch((errorObject) => setError(`${errorObject}`));
  }, []);

  async function createEmployee(
    firstName: string,
    lastName: string,
    departmentName: string
  ): Promise<ValidationResult> {
    try {
      const result = await EmployeeService.createEmployee(firstName, lastName, departmentName);

      if (result.isValid) {
        const updatedDepartments = await EmployeeService.fetchDepartments();
        setDepartments([...updatedDepartments]);
      }

      return result;
    } catch (errorObject) {
      return { isValid: false, errors: [`${errorObject}`] };
    }
  }

  return {
    departments,
    error,
    createEmployee
  };
}
