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

import { Patient } from "./patient.model";
import { Examination } from "../examination/examination.model";
import { Diagnose } from "../diagnose/diagnose.model";

export const getPatients = asyncHandler(
  async (req: Request, res: Response): Promise<any> => {
    const queryOBJ = { ...req.query };

    const { query, paginate } = await prepareRequest(queryOBJ, Patient);

    // query["include"] = [
    //   {
    //     model: Examination,
    //   },
    // ];

    // query["include"] = [Examination, Diagnose];

    const { data, success, statusCode, message } = await getModels(
      Patient,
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

export const getPatientById = asyncHandler(
  async (req: Request, res: Response): Promise<any> => {
    const { id } = req.params;
    const where = { where: { id } };
    const { data, success, statusCode } = await getModel(Patient, where);
    const message = success
      ? "Үйлчлүүлэгчийн дэлгэрэнгүй"
      : "Үйлчлүүлэгчийн дэлгэрэнгүйг авахад алдаа гарлаа!";
    const responseData = { success, message, data };
    return res.status(statusCode).json(responseData);
  }
);

export const addPatient = asyncHandler(
  async (req: Request, res: Response): Promise<any> => {
    const newPatient = req.body;
    const { data, success, statusCode } = await saveModel(Patient, newPatient);
    const message = success
      ? "Үйлчлүүлэгч амжилттай нэмлээ!"
      : "Үйлчлүүлэгч нэмэх үйлдэл амжилтгүй!";
    const responseData = {
      data,
      message,
      success,
      statusCode,
    };
    return res.status(statusCode).json(responseData);
  }
);

export const editPatientById = asyncHandler(
  async (req: Request, res: Response): Promise<any> => {
    const { id } = req.params;
    const where = { where: { id } };
    const editedCourse = { ...req.body };
    const { success, statusCode } = await updateModel(
      Patient,
      where,
      editedCourse
    );
    const message = success
      ? "Үйлчлүүлэгч засагдлаа!"
      : "Үйлчлүүлэгчийг засахад алдаа гарлаа!";
    const responseData = { success, message };
    return res.status(statusCode).json(responseData);
  }
);

export const deletePatient = asyncHandler(
  async (req: Request, res: Response): Promise<any> => {
    const { id } = req.params;
    const where = { where: { id } };
    const { success, statusCode } = await deleteModel(Patient, where);
    const message = success
      ? "Үйлчлүүлэгч устгагдлаа!"
      : "Үйлчлүүлэгчийг устгахад алдаа гарлаа!";
    const responseData = {
      success,
      statusCode,
      message,
    };
    return res.status(statusCode).json(responseData);
  }
);

export async function getPatientSeeds(
  req: Request,
  res: Response
): Promise<Response> {
  const courseSeeds = [
    {
      id: 1,
      name: "John Doe",
      registerNumber: "УБ69291015",
      address: "Улаанбаатар, Хан-Уул дүүрэг, 28-28",
      isUb: true,
      desc: "Ийм байдалтай байсан, ийм зовиуртай гэх мэт нэмэлт тайлбар бичнэ!!!",
      isInControl: true,
      createdAt: "2024-08-07T07:41:50.000Z",
      updatedAt: "2024-08-07T07:56:06.000Z",
      deletionDate: null,
    },
  ];
  return res.status(200).json(courseSeeds);
}
