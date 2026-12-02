import express from "express";
import type { Router } from "express";
import { validateRequest } from "../middleware/validate";
import { roleSchema } from "../validations/roleValidation";
import * as RoleController from "../controllers/roleController";

const router: Router = express.Router();

router.get("/roles", RoleController.getRoles);
router.post("/roles", validateRequest(roleSchema), RoleController.createRole);

export default router;
