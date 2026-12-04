import express from "express";
import type { Router } from "express";
import { validateRequest } from "../middleware/validate";
import { requireSignedIn } from "../middleware/requireSignedIn";
import { roleSchema } from "../validations/roleValidation";
import * as RoleController from "../controllers/roleController";

const router: Router = express.Router();

router.get("/roles", RoleController.getRoles);
router.post("/roles", requireSignedIn, validateRequest(roleSchema), RoleController.createRole);

export default router;
