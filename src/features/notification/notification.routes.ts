import { Router, Express } from "express";
import authenticate, { authorization } from "../../common/auth/authenticate";
import { NotificationController } from "./notification.controller";
const { create, deleteById, getList, getDetail, editById } =
  NotificationController;
const router = Router();

router.route("/").post(authenticate, authorization("super-admin"), create);
router.route("/").get(authenticate, getList);
router.route("/:id").get(authenticate, getDetail);
router.route("/:id").put(authenticate, authorization("super-admin"), editById);
router
  .route("/:id")
  .delete(authenticate, authorization("super-admin"), deleteById);

export function notificationsRoutes(app: Express) {
  app.use("/api/v1/notifications", router);
}
