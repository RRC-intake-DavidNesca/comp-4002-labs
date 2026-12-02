import type { Request, Response, NextFunction } from "express";
import * as EmployeeService from "../services/employeeService";
import { successResponse } from "../models/responseModel";

export async function getDepartments(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const departments = await EmployeeService.fetchDepartments();
    res.status(200).json(successResponse(departments, "Departments retrieved successfully"));
  } catch (error) {
    next(error);
  }
}

export async function createEmployee(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const employee = await EmployeeService.createEmployee(req.body.departmentName, req.body.employee);
    res.status(201).json(successResponse(employee, "Employee created successfully"));
  } catch (error) {
    next(error);
  }
}
