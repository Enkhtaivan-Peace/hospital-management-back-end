import { Request, Response } from "express";
import asyncHandler from "express-async-handler";
import { NotificationService } from "./notification.service";

export const getNotifications = asyncHandler(
  async (req: Request, res: Response): Promise<any> => {
    const { statusCode, message, data,paginate } =
      await NotificationService.getNotifications(req);
    return res.status(statusCode).json({ message, data, paginate });
  }
);

export const getNotificationById = asyncHandler(
  async (req: Request, res: Response): Promise<any> => {
    const { data, success, statusCode, message } =
      await NotificationService.getNotificationById(req);
    return res.status(statusCode).json({ message, data });
  }
);

export const editNotificationById = asyncHandler(
  async (req: Request, res: Response): Promise<any> => {
    const { success, statusCode } = await NotificationService.editNotificationById(req);
    return res.status(statusCode).json({ success });
  }
);

export const addNotification = asyncHandler(
  async (req: Request, res: Response): Promise<any> => {
    const { success, statusCode } = await NotificationService.addNotification(req);
    return res.status(statusCode).json({ success });
  }
);

export const deleteNotification = asyncHandler(
  async (req: Request, res: Response): Promise<any> => {
    const { success, statusCode } = await NotificationService.deleteNotification(req);
    return res.status(statusCode).json({ success });
  }
);
