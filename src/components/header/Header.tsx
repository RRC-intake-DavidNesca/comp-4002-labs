import logo from "./pixell-river-logo.svg";
import "./Header.css";

export function Header() {
  return (
    <header className="header">
      <img className="logo" src={logo} alt="Pixell River Financial logo" />
      <div>
        <h1>Pixell River Employee Directory</h1>
        <p>Welcome. Staff are listed by department below.</p>
      </div>
    </header>
  );
}
