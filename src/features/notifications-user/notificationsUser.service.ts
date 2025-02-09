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
import { IEdit } from "../notification/notification.service";

export const NotificationsUserService = {
  async getList(queryOBJ: Object) {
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
  async getDetail(id: number) {
    const where = { where: { id } };
    const { data, success, statusCode, message } = await getModel(
      NotificationsUser,
      where
    );
    return { data, success, statusCode, message };
  },

  async editById({ id, body }: IEdit) {
    const where = { where: { id } };
    const { success, statusCode } = await updateModel(
      NotificationsUser,
      where,
      body
    );
    return { success, statusCode };
  },

  async create(body: Object) {
    const { success, statusCode } = await saveModel(NotificationsUser, body);
    return { success, statusCode };
  },
  async deleteById(id: number) {
    const where = { where: { id } };
    const { success, statusCode } = await deleteModel(NotificationsUser, where);
    return { success, statusCode };
  },
};
