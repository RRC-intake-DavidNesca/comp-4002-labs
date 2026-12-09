import { Show } from "@clerk/react";
import { useRoles } from "../../hooks/useRoles";
import { AddRoleForm } from "../add-role-form/AddRoleForm";
import { SignInPrompt } from "../sign-in-prompt/SignInPrompt";
import "./Organization.css";

export function Organization() {
  const { roles, error, isLoading, createRole } = useRoles();

  return (
    <main className="organization-page">
      <h2>Organization</h2>
      {isLoading && <p>Loading...</p>}
      {error && <p>Something went wrong: {error}</p>}
      {roles.map((role) => (
        <div className="person" key={role.id}>
          <span>{role.employee?.firstName} {role.employee?.lastName}</span>
          <span>{role.title}</span>
        </div>
      ))}
      <Show when="signed-out">
        <SignInPrompt message="Sign in to add a person to a role." />
      </Show>
      <Show when="signed-in">
        <AddRoleForm roles={roles} onAdd={createRole} />
      </Show>
    </main>
  );
}
