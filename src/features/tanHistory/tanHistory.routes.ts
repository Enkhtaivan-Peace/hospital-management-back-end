import { Router, Express } from "express";
import authenticate, { authorization } from "../../common/auth/authenticate";

import {
  getTanHistories,
  getTanHistoryById,
  addTanHistory,
  deleteTanHistory,
  editTanHistoryById,
  getPatientTanHistories,
} from "./tanHistory.controller";
const router = Router();

router.route("/").post(authenticate, authorization("editor"), addTanHistory);
router.route("/").get(authenticate, getTanHistories);
router.route("/:id").get(authenticate, getTanHistoryById);
router.route("/patient/:id").get(authenticate, getPatientTanHistories);
router
  .route("/:id")
  .put(authenticate, authorization("editor"), editTanHistoryById);
router
  .route("/:id")
  .delete(authenticate, authorization("editor"), deleteTanHistory);

export function tanHistoryRoutes(app: Express) {
  app.use("/api/v1/tanHistory", router);
}
