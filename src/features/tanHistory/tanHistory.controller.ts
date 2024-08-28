import { Request, Response } from "express";
import { prepareRequest } from "../../common/request/request.utils";
import asyncHandler from "express-async-handler";

import {
  deleteModel,
  getModel,
  getModels,
  saveModel,
  updateModel,
} from "../../utils/crud";

import { TanHistory } from "./tanHistory.model";
import { Patient } from "../patient/patient.model";
import { Tan } from "../tan/tan.model";

export const getTanHistories = asyncHandler(
  async (req: Request, res: Response): Promise<any> => {
    const queryOBJ = { ...req.query };
    const { query, paginate } = await prepareRequest(queryOBJ, TanHistory);

    // query["include"] = [
    //   {
    //     model: Patient,
    //     attributes: ["id", "name", "registerNumber"],
    //   },
    // ];
    const { data, success, statusCode, message } = await getModels(
      TanHistory,
      query
    );
    const responseData = {
      success,
      message,
      data,
      paginate,
    };
    return res.status(statusCode).json(responseData);
  }
);

export const getTanHistoryById = asyncHandler(
  async (req: Request, res: Response): Promise<any> => {
    const { id } = req.params;
    const where = { where: { id } };
    const { data, success, statusCode } = await getModel(TanHistory, where);
    const message = success
      ? "Тан уусан түүхийн дэлгэрэнгүй"
      : "Тан уусан түүхийн дэлгэрэнгүйг авахад алдаа гарлаа!";
    const responseData = { success, message, data };
    return res.status(statusCode).json(responseData);
  }
);

export const getPatientTanHistories = asyncHandler(
  async (req: Request, res: Response): Promise<any> => {
    const { id } = req.params;
    const queryOBJ = { ...req.query };
    const { query, paginate } = await prepareRequest(queryOBJ, TanHistory);
    query["where"] = {
      patientId: id,
    };
    query["include"] = [
      {
        model: Tan,
        attributes: ["id", "name"],
      },
    ];

    const { data, success, statusCode } = await getModels(TanHistory, query);
    const message = success
      ? "Тан уусан түүхийн дэлгэрэнгүй"
      : "Тан уусан түүхийн дэлгэрэнгүйг авахад алдаа гарлаа!";
    const responseData = { success, message, data, paginate };
    return res.status(statusCode).json(responseData);
  }
);

export const addTanHistory = asyncHandler(
  async (req: Request, res: Response): Promise<any> => {
    const newHistory = req.body;

    const { data, success, statusCode } = await saveModel(
      TanHistory,
      newHistory
    );
    const message = success
      ? "Тан уусан түүх амжилттай нэмлээ!"
      : "Тан уусан түүх нэмэх үйлдэл амжилтгүй!";
    const responseData = {
      data,
      message,
      success,
      statusCode,
    };
    return res.status(statusCode).json(responseData);
  }
);

export const editTanHistoryById = asyncHandler(
  async (req: Request, res: Response): Promise<any> => {
    const { id } = req.params;
    const where = { where: { id } };
    const editedExamination = { ...req.body };
    const { success, statusCode, message } = await updateModel(
      TanHistory,
      where,
      editedExamination
    );
    const responseData = { success, message };
    return res.status(statusCode).json(responseData);
  }
);

export const deleteTanHistory = asyncHandler(
  async (req: Request, res: Response): Promise<any> => {
    const { id } = req.params;
    const where = { where: { id } };
    const { success, statusCode } = await deleteModel(TanHistory, where);
    const message = success
      ? "Тан уусан түүх устгагдлаа!"
      : "Тан уусан түүх устгахад алдаа гарлаа!";
    const responseData = {
      success,
      statusCode,
      message,
    };
    return res.status(statusCode).json(responseData);
  }
);
