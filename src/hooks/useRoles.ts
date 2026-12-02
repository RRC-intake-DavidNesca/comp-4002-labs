import { useEffect, useState } from "react";
import * as RoleService from "../services/roleService";
import type { Role } from "../types/role";

export function useRoles() {
  const [roles, setRoles] = useState<Role[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    RoleService.fetchRoles()
      .then((result) => setRoles([...result]))
      .catch((errorObject) => setError(`${errorObject}`));
  }, []);

  return {
    roles,
    error
  };
}
