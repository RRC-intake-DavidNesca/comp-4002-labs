import { useEffect, useState } from "react";
import { useAuth } from "@clerk/react";
import * as RoleService from "../services/roleService";
import type { Role } from "@shared/types/role";
import type { ValidationResult } from "../types/validation";

export function useRoles() {
  const [roles, setRoles] = useState<Role[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { getToken, isSignedIn } = useAuth();

  useEffect(() => {
    RoleService.fetchRoles()
      .then((result) => setRoles([...result]))
      .catch((errorObject) => setError(`${errorObject}`));
  }, []);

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
        setRoles([...updatedRoles]);
      }

      return result;
    } catch (errorObject) {
      return { isValid: false, errors: [`${errorObject}`] };
    }
  }

  return {
    roles,
    error,
    createRole
  };
}
