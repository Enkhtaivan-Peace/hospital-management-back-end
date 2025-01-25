import { Request } from "express";
import {
  deleteModel,
  getModel,
  getModels,
  saveModel,
  updateModel,
} from "../../utils/crud";
import { NotificationsUser } from "./notificationsUser.model";
import { prepareRequest } from "../../common/request/request.utils";

export const NotificationsUserService = {
  getUserNotifications: async (req: Request) => {
    const queryOBJ = { ...req.query };
    const { query, paginate } = await prepareRequest(
      queryOBJ,
      NotificationsUser
    );
    const where = { ...query };
    const { data, success, statusCode, message } = await getModels(
      NotificationsUser,
      where
    );
    return { statusCode, success, message, data, paginate };
  },
  getUserNotificationById: async (req: Request) => {
    const { id } = req.params;
    const where = { where: { id } };
    const { data, success, statusCode, message } = await getModel(
      NotificationsUser,
      where
    );
    return { data, success, statusCode, message };
  },

  editUserNotificationById: async (req: Request) => {
    const { id } = req.params;
    const where = { where: { id } };
    const { success, statusCode } = await updateModel(
      NotificationsUser,
      where,
      req.body
    );
    return { success, statusCode };
  },

  addUserNotification: async (req: Request) => {
    const { success, statusCode } = await saveModel(
      NotificationsUser,
      req.body
    );
    return { success, statusCode };
  },
  deleteUserNotification: async (req: Request) => {
    const { id } = req.params;
    const where = { where: { id } };
    const { success, statusCode } = await deleteModel(NotificationsUser, where);
    return { success, statusCode };
  },
};
