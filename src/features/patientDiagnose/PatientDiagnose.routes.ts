import { Router, Express } from "express";
import {
  addDiagnosePatient,
  getDiagnosePatientsList,
  getPatientDiagnoses,
  getPatientDiagnosesList,
} from "./PatientDiagnose.controller";
const router = Router();

router.route("/").get(getPatientDiagnoses);
router.route("/").post(addDiagnosePatient);
router.route("/patientDetail").get(getPatientDiagnosesList);
router.route("/diagnoseDetail").get(getDiagnosePatientsList);

export function patientDiagnoseRoutes(app: Express) {
  // app.get("/api/v1/courses/seeds", getDiagnoseSeeds);
  app.use("/api/v1/patientDiagnose", router);
}
