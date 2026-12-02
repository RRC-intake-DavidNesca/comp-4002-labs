import Joi from "joi";
import type { ObjectSchema } from "joi";

const firstNameMessage = "First name must be at least 3 characters.";
const departmentMessage = "Employee must be added to an existing department.";

export const employeeSchema: ObjectSchema = Joi.object({
  firstName: Joi.string().trim().min(3).required().messages({
    "any.required": firstNameMessage,
    "string.empty": firstNameMessage,
    "string.min": firstNameMessage
  }),
  lastName: Joi.string().allow("").optional()
});

export const newEmployeeSchema: ObjectSchema = Joi.object({
  departmentName: Joi.string().required().messages({
    "any.required": departmentMessage,
    "string.empty": departmentMessage
  }),
  employee: employeeSchema.required()
});
