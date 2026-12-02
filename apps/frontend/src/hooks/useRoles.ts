import { useEffect, useState } from "react";
import * as RoleService from "../services/roleService";
import type { Role } from "@shared/types/role";
import type { ValidationResult } from "../types/validation";

export function useRoles() {
  const [roles, setRoles] = useState<Role[]>([]);
  const [error, setError] = useState<string | null>(null);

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
      const result = await RoleService.createRole(firstName, lastName, title);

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
