import * as RoleRepo from "../apis/roleRepo";

export async function fetchRoles() {
  const roles = await RoleRepo.fetchRoles();
  return roles;
}
