import type { Request, Response, NextFunction } from "express";
import type { ObjectSchema } from "joi";
import { errorResponse } from "../models/responseModel";

export function validate(schema: ObjectSchema, data: object): void {
  const { error } = schema.validate(data, { abortEarly: false });

  if (error) {
    throw new Error(
      `Validation error: ${error.details.map((detail) => detail.message).join(", ")}`
    );
  }
}

export function validateRequest(schema: ObjectSchema) {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      validate(schema, { ...req.body, ...req.params, ...req.query });
      next();
    } catch (error) {
      res.status(400).json(errorResponse((error as Error).message, "VALIDATION_ERROR"));
    }
  };
}
