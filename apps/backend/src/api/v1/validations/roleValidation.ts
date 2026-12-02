import Joi from "joi";
import type { ObjectSchema } from "joi";
import { employeeSchema } from "./employeeValidation";

export const roleSchema: ObjectSchema = Joi.object({
  title: Joi.string().trim().required().messages({
    "any.required": "Role is required.",
    "string.empty": "Role is required."
  }),
  employee: employeeSchema.required()
});
