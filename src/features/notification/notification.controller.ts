import { Request, Response } from "express";
import asyncHandler from "express-async-handler";
import { NotificationService } from "./notification.service";

export const NotificationController = {
  getList: asyncHandler(async (req: Request, res: Response): Promise<any> => {
    const queryOBJ = { ...req.query };
    const { statusCode, message, data, paginate } =
      await NotificationService.getList(queryOBJ);
    return res.status(statusCode).json({ message, data, paginate });
  }),

  getDetail: asyncHandler(async (req: Request, res: Response): Promise<any> => {
    const { id } = req.params;
    const { data, success, statusCode, message } =
      await NotificationService.getDetail(+id);
    return res.status(statusCode).json({ message, data });
  }),

  editById: asyncHandler(async (req: Request, res: Response): Promise<any> => {
    const { id } = req.params;
    const body = req.body;
    const { success, statusCode } = await NotificationService.editById({
      id: +id,
      body,
    });
    return res.status(statusCode).json({ success });
  }),

  create: asyncHandler(async (req: Request, res: Response): Promise<any> => {
    const body = req.body;
    const { success, statusCode } = await NotificationService.create(body);
    return res.status(statusCode).json({ success });
  }),

  deleteById: asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
      const { id } = req.params;

      const { success, statusCode } = await NotificationService.deleteById(+id);
      return res.status(statusCode).json({ success });
    }
  ),
};
