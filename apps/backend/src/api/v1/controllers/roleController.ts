import type { Request, Response, NextFunction } from "express";
import * as RoleService from "../services/roleService";
import { successResponse } from "../models/responseModel";

export async function getRoles(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const roles = await RoleService.fetchRoles();
    res.status(200).json(successResponse(roles, "Roles retrieved successfully"));
  } catch (error) {
    next(error);
  }
}

export async function createRole(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const role = await RoleService.createRole(req.body.title, req.body.employee);
    res.status(201).json(successResponse(role, "Role saved successfully"));
  } catch (error) {
    next(error);
  }
}
