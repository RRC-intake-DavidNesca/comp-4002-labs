import express from "express";
import type { Router } from "express";
import { validateRequest } from "../middleware/validate";
import { requireSignedIn } from "../middleware/requireSignedIn";
import { newEmployeeSchema } from "../validations/employeeValidation";
import * as EmployeeController from "../controllers/employeeController";

const router: Router = express.Router();

router.get("/departments", EmployeeController.getDepartments);
router.post("/employees", requireSignedIn, validateRequest(newEmployeeSchema), EmployeeController.createEmployee);

export default router;
