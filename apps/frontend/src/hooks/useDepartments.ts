import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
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

  const createEmployeeMutation = useMutation({
    mutationFn: async ({
      firstName,
      lastName,
      departmentName
    }: {
      firstName: string;
      lastName: string;
      departmentName: string;
    }) => {
      const sessionToken = isSignedIn ? await getToken() : null;

      if (!sessionToken) {
        return { isValid: false, errors: ["Sign in to add an employee."] } satisfies ValidationResult;
      }

      return EmployeeService.createEmployee(firstName, lastName, departmentName, sessionToken);
    },
    onSuccess: (result) => {
      if (result.isValid) {
        queryClient.invalidateQueries({ queryKey: ["departments"] });
      }
    }
  });

  async function createEmployee(
    firstName: string,
    lastName: string,
    departmentName: string
  ): Promise<ValidationResult> {
    try {
      return await createEmployeeMutation.mutateAsync({ firstName, lastName, departmentName });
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
