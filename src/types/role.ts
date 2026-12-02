import type { Employee } from "./employee";

export interface Role {
  id: number;
  title: string;
  employee?: Employee;
}
