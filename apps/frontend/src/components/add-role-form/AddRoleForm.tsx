import { usePersonForm } from "../../hooks/usePersonForm";
import * as RoleService from "../../services/roleService";
import type { ValidationResult } from "../../types/validation";
import "./AddRoleForm.css";

interface AddRoleFormProps {
  onAdd: (firstName: string, lastName: string, title: string) => Promise<ValidationResult>;
}

export function AddRoleForm({ onAdd }: AddRoleFormProps) {
  const {
    firstName,
    lastName,
    assignment: title,
    formMessages,
    handleSubmit
  } = usePersonForm(RoleService.validateRole, onAdd);

  return (
    <form className="add-role-form" onSubmit={handleSubmit}>
      <h2>Add a person to a role</h2>
      <label>
        First name
        <input
          type="text"
          value={firstName.value}
          onChange={(event) => firstName.setValue(event.target.value)}
        />
      </label>
      {firstName.messages.map((message) => (
        <p className="message" key={message}>{message}</p>
      ))}
      <label>
        Last name
        <input
          type="text"
          value={lastName.value}
          onChange={(event) => lastName.setValue(event.target.value)}
        />
      </label>
      <label>
        Role
        <input
          type="text"
          value={title.value}
          onChange={(event) => title.setValue(event.target.value)}
        />
      </label>
      {title.messages.map((message) => (
        <p className="message" key={message}>{message}</p>
      ))}
      <button type="submit">Add person</button>
      {formMessages.map((message) => (
        <p className="message" key={message}>{message}</p>
      ))}
    </form>
  );
}
