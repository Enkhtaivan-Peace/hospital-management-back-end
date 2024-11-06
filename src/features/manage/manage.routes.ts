import { Router, Express } from "express";
import authenticate, { authorization } from "../../common/auth/authenticate";
import { editManageById, getManageById } from "./manage.controller";

const router = Router();

router.route("/:id").get(authenticate, getManageById);
router
  .route("/:id")
  .put(authenticate, authorization("super-admin"), editManageById);

export function manageRoutes(app: Express) {
  app.use("/api/v1/manage", router);
}
