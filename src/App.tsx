import { Route, Routes } from "react-router-dom";
import { Employees } from "./components/employees/Employees";
import { Layout } from "./components/layout/Layout";
import { Organization } from "./components/organization/Organization";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Employees />} />
        <Route path="employees" element={<Employees />} />
        <Route path="organization" element={<Organization />} />
      </Route>
    </Routes>
  );
}

export default App;
