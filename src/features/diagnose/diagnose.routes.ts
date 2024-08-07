import { Router, Express } from "express";
import {
  getDiagnoses,
  getDiagnoseById,
  addDiagnose,
  deleteDiagnose,
  editDiagnoseById,
  getDiagnoseSeeds,
} from "./diagnose.controller";
const router = Router();

router.route("/").post(addDiagnose);
router.route("/").get(getDiagnoses);
router.route("/:id").get(getDiagnoseById);
router.route("/:id").put(editDiagnoseById);
router.route("/:id").delete(deleteDiagnose);

export function diagnoseRoutes(app: Express) {
  app.get("/api/v1/diagnoses/seeds", getDiagnoseSeeds);
  app.use("/api/v1/diagnoses", router);
}
