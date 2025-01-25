import { Request, Response } from "express";
import asyncHandler from "express-async-handler";
import { NotificationsUserService } from "./notificationsUser.service";

export const getNotifications = asyncHandler(
  async (req: Request, res: Response): Promise<any> => {
    const { statusCode, message, data, paginate } =
      await NotificationsUserService.getUserNotifications(req);
    return res.status(statusCode).json({ message, data, paginate });
  }
);

export const getNotificationById = asyncHandler(
  async (req: Request, res: Response): Promise<any> => {
    const { data, success, statusCode, message } =
      await NotificationsUserService.getUserNotificationById(req);
    return res.status(statusCode).json({ message, data });
  }
);

export const editNotificationById = asyncHandler(
  async (req: Request, res: Response): Promise<any> => {
    const { success, statusCode } =
      await NotificationsUserService.editUserNotificationById(req);
    return res.status(statusCode).json({ success });
  }
);

export const addNotification = asyncHandler(
  async (req: Request, res: Response): Promise<any> => {
    const { success, statusCode } =
      await NotificationsUserService.addUserNotification(req);
    return res.status(statusCode).json({ success });
  }
);

export const deleteNotification = asyncHandler(
  async (req: Request, res: Response): Promise<any> => {
    const { success, statusCode } =
      await NotificationsUserService.deleteUserNotification(req);
    return res.status(statusCode).json({ success });
  }
);
