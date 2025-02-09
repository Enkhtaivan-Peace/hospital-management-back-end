import { Request, Response } from "express";
import { NotificationsUserService } from "./notificationsUser.service";
import { AsyncHandler } from "../../utils/decorators";

class NotificationUserController {
  @AsyncHandler
  async getList(req: Request, res: Response): Promise<any> {
    const queryOBJ = { ...req.query };
    const { statusCode, message, data, paginate } =
      await NotificationsUserService.getList(queryOBJ);
    return res.status(statusCode).json({ message, data, paginate });
  }

  @AsyncHandler
  async getDetail(req: Request, res: Response): Promise<any> {
    const { id } = req.params;
    const { data, statusCode, message } =
      await NotificationsUserService.getDetail(+id);
    return res.status(statusCode).json({ message, data });
  }

  @AsyncHandler
  async editById(req: Request, res: Response): Promise<any> {
    const { id } = req.params;
    const body = req.body;
    const { success, statusCode } = await NotificationsUserService.editById({
      id: +id,
      body,
    });
    return res.status(statusCode).json({ success });
  }

  @AsyncHandler
  async create(req: Request, res: Response): Promise<any> {
    const body = req.body;
    const { success, statusCode } = await NotificationsUserService.create(body);
    return res.status(statusCode).json({ success });
  }

  @AsyncHandler
  async deleteById(req: Request, res: Response): Promise<any> {
    const { id } = req.params;
    const { success, statusCode } = await NotificationsUserService.deleteById(
      +id
    );
    return res.status(statusCode).json({ success });
  }
}

export const notificationUserController = new NotificationUserController();
