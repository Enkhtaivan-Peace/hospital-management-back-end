import { Router, Express } from "express";
import authenticate, { authorization } from "../../common/auth/authenticate";

import {
  getTans,
  getTanById,
  addTan,
  deleteTan,
  editTanById,
} from "./tan.controller";
const router = Router();

router.route("/").post(authenticate, authorization("editor"), addTan);
router.route("/").get(authenticate, getTans);
router.route("/:id").get(authenticate, getTanById);
router.route("/:id").put(authenticate, authorization("editor"), editTanById);
router.route("/:id").delete(authenticate, authorization("editor"), deleteTan);

export function tanRoutes(app: Express) {
  app.use("/api/v1/tan", router);
}
