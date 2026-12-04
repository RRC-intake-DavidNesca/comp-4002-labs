import { NavLink } from "react-router-dom";
import { Show, SignInButton, SignOutButton, UserButton } from "@clerk/react";
import "./Nav.css";

export function Nav() {
  return (
    <nav className="nav">
      <NavLink to="/employees">Employees</NavLink>
      <NavLink to="/organization">Organization</NavLink>
      <div className="nav-account">
        <Show when="signed-out">
          <SignInButton />
        </Show>
        <Show when="signed-in">
          <UserButton />
          <SignOutButton />
        </Show>
      </div>
    </nav>
  );
}
