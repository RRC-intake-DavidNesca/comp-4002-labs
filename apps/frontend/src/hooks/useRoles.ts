import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@clerk/react";
import * as RoleService from "../services/roleService";
import type { ValidationResult } from "../types/validation";

export function useRoles() {
  const queryClient = useQueryClient();
  const { getToken, isSignedIn } = useAuth();
  const rolesQuery = useQuery({
    queryKey: ["roles"],
    queryFn: () => RoleService.fetchRoles()
  });

  async function createRole(
    firstName: string,
    lastName: string,
    title: string
  ): Promise<ValidationResult> {
    try {
      const sessionToken = isSignedIn ? await getToken() : null;

      if (!sessionToken) {
        return { isValid: false, errors: ["Sign in to add a person to a role."] };
      }

      const result = await RoleService.createRole(firstName, lastName, title, sessionToken);

      if (result.isValid) {
        const updatedRoles = await RoleService.fetchRoles();
        queryClient.setQueryData(["roles"], [...updatedRoles]);
      }

      return result;
    } catch (errorObject) {
      return { isValid: false, errors: [`${errorObject}`] };
    }
  }

  return {
    roles: rolesQuery.data ?? [],
    error: rolesQuery.error ? `${rolesQuery.error}` : null,
    isLoading: rolesQuery.isPending,
    createRole
  };
}
