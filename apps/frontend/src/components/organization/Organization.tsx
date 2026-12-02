import { useRoles } from "../../hooks/useRoles";
import { AddRoleForm } from "../add-role-form/AddRoleForm";
import "./Organization.css";

export function Organization() {
  const { roles, error, createRole } = useRoles();

  return (
    <main className="organization-page">
      <h2>Organization</h2>
      {error && <p>Something went wrong: {error}</p>}
      {roles.map((role) => (
        <div className="person" key={role.id}>
          <span>{role.employee?.firstName} {role.employee?.lastName}</span>
          <span>{role.title}</span>
        </div>
      ))}
      <AddRoleForm roles={roles} onAdd={createRole} />
    </main>
  );
}
