import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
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

  const createRoleMutation = useMutation({
    mutationFn: async ({
      firstName,
      lastName,
      title
    }: {
      firstName: string;
      lastName: string;
      title: string;
    }) => {
      const sessionToken = isSignedIn ? await getToken() : null;

      if (!sessionToken) {
        return { isValid: false, errors: ["Sign in to add a person to a role."] } satisfies ValidationResult;
      }

      return RoleService.createRole(firstName, lastName, title, sessionToken);
    },
    onSuccess: (result) => {
      if (result.isValid) {
        queryClient.invalidateQueries({ queryKey: ["roles"] });
      }
    }
  });

  async function createRole(
    firstName: string,
    lastName: string,
    title: string
  ): Promise<ValidationResult> {
    try {
      return await createRoleMutation.mutateAsync({ firstName, lastName, title });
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
