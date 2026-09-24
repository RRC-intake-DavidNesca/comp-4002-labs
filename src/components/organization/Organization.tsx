import roleData from "../../data/roles";
import "./Organization.css";

export function Organization() {
  return (
    <main className="organization-page">
      <h2>Organization</h2>
      {roleData.map((person) => (
        <div
          className="person"
          key={`${person.firstName}-${person.lastName}-${person.role}`}
        >
          <span>{person.firstName} {person.lastName}</span>
          <span>{person.role}</span>
        </div>
      ))}
    </main>
  );
}
