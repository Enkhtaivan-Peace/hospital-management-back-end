import { Router, Express } from "express";
import authenticate, { authorization } from "../../common/auth/authenticate";
import {
  addNotification,
  deleteNotification,
  editNotificationById,
  getNotificationById,
  getNotifications,
} from "./notificationsUser.controller";

const router = Router();

router
  .route("/")
  .post(authenticate, authorization("super-admin"), addNotification);
router.route("/").get(authenticate, getNotifications);
router.route("/:id").get(authenticate, getNotificationById);
router
  .route("/:id")
  .put(authenticate, authorization("super-admin"), editNotificationById);
router
  .route("/:id")
  .delete(authenticate, authorization("super-admin"), deleteNotification);

export function notificationsRoutes(app: Express) {
  app.use("/api/v1/notifications", router);
}
