import { Router, Express } from "express";
import authenticate, { authorization } from "../../common/auth/authenticate";
import {
  getDiagnoses,
  getDiagnoseById,
  addDiagnose,
  deleteDiagnose,
  editDiagnoseById,
  getDiagnoseSeeds,
} from "./diagnose.controller";
const router = Router();

router.route("/").post(authenticate, authorization("editor"), addDiagnose);
router.route("/").get(authenticate, getDiagnoses);
router.route("/:id").get(authenticate, getDiagnoseById);
router
  .route("/:id")
  .put(authenticate, authorization("editor"), editDiagnoseById);
router
  .route("/:id")
  .delete(authenticate, authorization("editor"), deleteDiagnose);

export function diagnoseRoutes(app: Express) {
  app.get("/api/v1/diagnoses/seeds", getDiagnoseSeeds);
  app.use("/api/v1/diagnoses", router);
}
