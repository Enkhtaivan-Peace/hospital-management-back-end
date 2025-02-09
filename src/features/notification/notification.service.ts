import { Request } from "express";
import {
  deleteModel,
  getModel,
  getModels,
  saveModel,
  updateModel,
} from "../../utils/crud";
import { Notification } from "./notification.model";
import { prepareRequest } from "../../common/request/request.utils";

export interface IEdit {
  id: number;
  body: any;
}

export const NotificationService = {
  async getList(queryOBJ: Object) {
    const { query, paginate } = await prepareRequest(queryOBJ, Notification);
    const where = { ...query };
    const { data, success, statusCode, message } = await getModels(
      Notification,
      where
    );
    return { statusCode, success, message, data, paginate };
  },

  getDetail: async (id: number) => {
    const where = { where: { id } };
    const { data, success, statusCode, message } = await getModel(
      Notification,
      where
    );
    return { data, success, statusCode, message };
  },

  editById: async ({ id, body }: IEdit) => {
    const where = { where: { id } };
    const { success, statusCode } = await updateModel(
      Notification,
      where,
      body
    );
    return { success, statusCode };
  },

  async create(body: Object) {
    const { success, statusCode } = await saveModel(Notification, body);
    return { success, statusCode };
  },
  async deleteById(id: number) {
    const where = { where: { id } };
    const { success, statusCode } = await deleteModel(Notification, where);
    return { success, statusCode };
  },
};
