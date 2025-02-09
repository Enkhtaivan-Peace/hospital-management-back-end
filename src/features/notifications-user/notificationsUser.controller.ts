import { Request, Response } from "express";
import asyncHandler from "express-async-handler";
import { NotificationsUserService } from "./notificationsUser.service";

export const NotificationUserController = {
  getList: asyncHandler(async (req: Request, res: Response): Promise<any> => {
    const queryOBJ = { ...req.query };
    const { statusCode, message, data, paginate } =
      await NotificationsUserService.getList(queryOBJ);
    return res.status(statusCode).json({ message, data, paginate });
  }),
  getDetail: asyncHandler(async (req: Request, res: Response): Promise<any> => {
    const { id } = req.params;
    const { data, success, statusCode, message } =
      await NotificationsUserService.getDetail(+id);
    return res.status(statusCode).json({ message, data });
  }),

  editById: asyncHandler(async (req: Request, res: Response): Promise<any> => {
    const { id } = req.params;
    const body = req.body;

    const { success, statusCode } = await NotificationsUserService.editById({
      id: +id,
      body,
    });
    return res.status(statusCode).json({ success });
  }),
  create: asyncHandler(async (req: Request, res: Response): Promise<any> => {
    const body = req.body;

    const { success, statusCode } = await NotificationsUserService.create(body);
    return res.status(statusCode).json({ success });
  }),
  deleteById: asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
      const { id } = req.params;
      const { success, statusCode } = await NotificationsUserService.deleteById(
        +id
      );
      return res.status(statusCode).json({ success });
    }
  ),
};
