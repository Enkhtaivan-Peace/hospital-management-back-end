import { Router, Express } from "express";
import authenticate, { authorization } from "../../common/auth/authenticate";

import {
  getExaminations,
  getExaminationById,
  addExamination,
  deleteExamination,
  editExaminationById,
} from "./examination.controller";
const router = Router();

router.route("/").post(authenticate, authorization("editor"), addExamination);
router.route("/").get(authenticate, getExaminations);
router.route("/:id").get(authenticate, getExaminationById);
router
  .route("/:id")
  .put(authenticate, authorization("editor"), editExaminationById);
router
  .route("/:id")
  .delete(authenticate, authorization("editor"), deleteExamination);

export function examinationRoutes(app: Express) {
  app.use("/api/v1/examinations", router);
}
