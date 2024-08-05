import { Router, Express } from "express";
import { getPatientDiagnoses } from "./PatientDiagnose.controller";
const router = Router();

router.route("/").get(getPatientDiagnoses);

export function patientDiagnoseRoutes(app: Express) {
  // app.get("/api/v1/courses/seeds", getDiagnoseSeeds);
  app.use("/api/v1/courses", router);
}
