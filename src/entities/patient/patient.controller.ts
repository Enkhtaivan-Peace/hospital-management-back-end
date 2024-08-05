import { Request, Response } from "express";
import { prepareRequest } from "../../common/request/request.utils";
import {
  deleteModel,
  getModel,
  getModels,
  saveModel,
  updateModel,
} from "../../utils/crud";
import { createRandomCourses } from "../../utils/seed";
import { slugger } from "../../utils/string";
import { Patient } from "./patient.model";

export async function getPatients(
  req: Request,
  res: Response
): Promise<Response> {
  const queryOBJ = { ...req.query };
  const { query, paginate } = await prepareRequest(queryOBJ, Patient);
  const { data, success, statusCode, message } = await getModels(
    Patient,
    query
  );
  const responseData = {
    success,
    message,
    // statusCode,
    data,
    paginate,
  };
  return res.status(statusCode).json(responseData);
}

export async function getPatientById(
  req: Request,
  res: Response
): Promise<Response> {
  const { id } = req.params;
  const where = { where: { id } };
  const { data, success, statusCode } = await getModel(Patient, where);
  const message = success
    ? "Үйлчлүүлэгчийн дэлгэрэнгүй"
    : "Үйлчлүүлэгчийн дэлгэрэнгүйг авахад алдаа гарлаа!";
  const responseData = { success, message, data };
  return res.status(statusCode).json(responseData);
}

export async function addPatient(
  req: Request,
  res: Response
): Promise<Response> {
  const newCourse = req.body;
  const { data, success, statusCode } = await saveModel(Patient, newCourse);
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

export async function editPatientById(
  req: Request,
  res: Response
): Promise<Response> {
  const { id } = req.params;
  const where = { where: { id } };
  const slug = slugger(req.body.name);
  const editedCourse = { ...req.body, slug };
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

export async function deletePatient(
  req: Request,
  res: Response
): Promise<Response> {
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
  return res.status(200).json(responseData);
}

export async function getPatientSeeds(
  req: Request,
  res: Response
): Promise<Response> {
  const courseSeeds = createRandomCourses(100);
  return res.status(200).json(courseSeeds);
}
