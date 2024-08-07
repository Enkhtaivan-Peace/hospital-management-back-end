import { Router, Express } from "express";
import {
  getPatients,
  getPatientById,
  addPatient,
  deletePatient,
  editPatientById,
  getPatientSeeds,
} from "./patient.controller";
const router = Router();

router.route("/").post(addPatient);
router.route("/").get(getPatients);
router.route("/:id").get(getPatientById);
router.route("/:id").put(editPatientById);
router.route("/:id").delete(deletePatient);

export function patientRoutes(app: Express) {
  app.get("/api/v1/courses/seeds", getPatientSeeds);
  app.use("/api/v1/patients", router);
}
