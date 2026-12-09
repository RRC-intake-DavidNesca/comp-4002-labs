import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@clerk/react";
import * as EmployeeService from "../services/employeeService";
import type { ValidationResult } from "../types/validation";

export function useDepartments() {
  const queryClient = useQueryClient();
  const { getToken, isSignedIn } = useAuth();
  const departmentsQuery = useQuery({
    queryKey: ["departments"],
    queryFn: () => EmployeeService.fetchDepartments()
  });

  async function createEmployee(
    firstName: string,
    lastName: string,
    departmentName: string
  ): Promise<ValidationResult> {
    try {
      const sessionToken = isSignedIn ? await getToken() : null;

      if (!sessionToken) {
        return { isValid: false, errors: ["Sign in to add an employee."] };
      }

      const result = await EmployeeService.createEmployee(firstName, lastName, departmentName, sessionToken);

      if (result.isValid) {
        const updatedDepartments = await EmployeeService.fetchDepartments();
        queryClient.setQueryData(["departments"], [...updatedDepartments]);
      }

      return result;
    } catch (errorObject) {
      return { isValid: false, errors: [`${errorObject}`] };
    }
  }

  return {
    departments: departmentsQuery.data ?? [],
    error: departmentsQuery.error ? `${departmentsQuery.error}` : null,
    isLoading: departmentsQuery.isPending,
    createEmployee
  };
}
