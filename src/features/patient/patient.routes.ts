import { Router, Express } from "express";
import authenticate, { authorization } from "../../common/auth/authenticate";

import {
  getPatients,
  getPatientById,
  addPatient,
  deletePatient,
  editPatientById,
  getPatientSeeds,
} from "./patient.controller";
const router = Router();

router.route("/").post(authenticate, authorization("editor"), addPatient);
router.route("/").get(authenticate, getPatients);
router.route("/:id").get(authenticate, getPatientById);
router
  .route("/:id")
  .put(authenticate, authorization("editor"), editPatientById);
router
  .route("/:id")
  .delete(authenticate, authorization("editor"), deletePatient);

export function patientRoutes(app: Express) {
  app.get("/api/v1/courses/seeds", getPatientSeeds);
  app.use("/api/v1/patients", router);
}
