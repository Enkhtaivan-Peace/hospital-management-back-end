import { Router, Express } from "express";
import authenticate, { authorization } from "../../common/auth/authenticate";

import {
  addDiagnosePatient,
  getDiagnosePatientsList,
  getPatientDiagnoses,
  getPatientDiagnosesList,
  deleteDiagnosePatient,
} from "./patientDiagnose.controllers";
const router = Router();

router
  .route("/")
  .get(authenticate, authorization("editor"), getPatientDiagnoses);
router
  .route("/")
  .post(authenticate, authorization("editor"), addDiagnosePatient);
router
  .route("/")
  .delete(authenticate, authorization("editor"), deleteDiagnosePatient);

router
  .route("/patientDetail")
  .get(authenticate, authorization("editor"), getPatientDiagnosesList);
router
  .route("/diagnoseDetail")
  .get(authenticate, authorization("editor"), getDiagnosePatientsList);

export function patientDiagnoseRoutes(app: Express) {
  // app.get("/api/v1/courses/seeds", getDiagnoseSeeds);
  app.use("/api/v1/patientDiagnose", router);
}
