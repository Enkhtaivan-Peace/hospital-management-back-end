import { Request, Response } from "express";
import { NotificationService } from "./notification.service";
import { AsyncHandler } from "../../utils/decorators";

class NotificationController {
  @AsyncHandler
  async getList(req: Request, res: Response): Promise<any> {
    const queryOBJ = { ...req.query };
    const { statusCode, message, data, paginate } =
      await NotificationService.getList(queryOBJ);
    return res.status(statusCode).json({ message, data, paginate });
  }

  @AsyncHandler
  async getDetail(req: Request, res: Response): Promise<any> {
    const { id } = req.params;
    const { data, success, statusCode, message } =
      await NotificationService.getDetail(+id);
    return res.status(statusCode).json({ message, data });
  }

  @AsyncHandler
  async create(req: Request, res: Response): Promise<any> {
    const body = req.body;
    const { success, statusCode } = await NotificationService.create(body);
    return res.status(statusCode).json({ success });
  }

  @AsyncHandler
  async editById(req: Request, res: Response): Promise<any> {
    const { id } = req.params;
    const body = req.body;
    const { success, statusCode } = await NotificationService.editById({
      id: +id,
      body,
    });
    return res.status(statusCode).json({ success });
  }

  @AsyncHandler
  async deleteById(req: Request, res: Response): Promise<any> {
    const { id } = req.params;
    const { success, statusCode } = await NotificationService.deleteById(+id);
    return res.status(statusCode).json({ success });
  }
}

export const notificationController = new NotificationController();
