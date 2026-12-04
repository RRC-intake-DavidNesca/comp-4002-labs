import type { Request, Response, NextFunction } from "express";
import { getAuth } from "@clerk/express";
import { errorResponse } from "../models/responseModel";

export function requireSignedIn(req: Request, res: Response, next: NextFunction): void {
  const { userId } = getAuth(req);

  if (!userId) {
    res.status(401).json(errorResponse("You must be signed in to make this request", "UNAUTHORIZED"));
    return;
  }

  next();
}
