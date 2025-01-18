import { Request } from "express";
import { deleteModel, getModel, getModels, saveModel, updateModel } from "../../utils/crud";
import { Notification } from "./notification.model";
import { prepareRequest } from "../../common/request/request.utils";

export const NotificationService = {

  getNotifications: async (req: Request) => {
    const queryOBJ = { ...req.query }
    const { query, paginate } = await prepareRequest(queryOBJ, Notification)
    const where = { ...query }
    const { data, success, statusCode, message } = await getModels(
      Notification,
       where
    );
    return { statusCode, success, message, data,paginate };
  },
  getNotificationById: async (req: Request) => {
    const { id } = req.params;
    const where = { where: { id } };
    const { data, success, statusCode, message } = await getModel(
      Notification,
      where
    );
    return { data, success, statusCode, message };
  },

  editNotificationById: async (req: Request) => {
    const { id } = req.params;
    const where = { where: { id } };
    const { success, statusCode } = await updateModel(Notification, where, req.body);
    return { success, statusCode };
  },

  addNotification: async (req: Request) => {
    const { success, statusCode } = await saveModel(Notification, req.body);
    return { success, statusCode };
  },
  deleteNotification: async (req: Request) => {
    const { id } = req.params;
    const where = { where: { id } };
    const { success, statusCode } = await deleteModel(Notification, where);
    return { success, statusCode };
  },
};
