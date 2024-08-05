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
import { Diagnose } from "./diagnose.model";

export async function getDiagnoses(
  req: Request,
  res: Response
): Promise<Response> {
  const queryOBJ = { ...req.query };
  const { query, paginate } = await prepareRequest(queryOBJ, Diagnose);
  const { data, success, statusCode, message } = await getModels(
    Diagnose,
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

export async function getDiagnoseById(
  req: Request,
  res: Response
): Promise<Response> {
  const { id } = req.params;
  const where = { where: { id } };
  const { data, success, statusCode } = await getModel(Diagnose, where);
  const message = success
    ? "Онош дэлгэрэнгүй"
    : "Онош дэлгэрэнгүйг авахад алдаа гарлаа!";
  const responseData = { success, message, data };
  return res.status(statusCode).json(responseData);
}

export async function addDiagnose(
  req: Request,
  res: Response
): Promise<Response> {
  const newDiagnose = req.body;
  const { data, success, statusCode } = await saveModel(Diagnose, newDiagnose);
  const message = success
    ? "Онош амжилттай нэмлээ!"
    : "Онош нэмэх үйлдэл амжилтгүй!";
  const responseData = {
    data,
    message,
    success,
    statusCode,
  };
  return res.status(statusCode).json(responseData);
}

export async function editDiagnoseById(
  req: Request,
  res: Response
): Promise<Response> {
  const { id } = req.params;
  const where = { where: { id } };
  const slug = slugger(req.body.name);
  const editedDiagnose = { ...req.body, slug };
  const { success, statusCode } = await updateModel(
    Diagnose,
    where,
    editedDiagnose
  );
  const message = success ? "Онош засагдлаа!" : "Онош засахад алдаа гарлаа!";
  const responseData = { success, message };
  return res.status(statusCode).json(responseData);
}

export async function deleteDiagnose(
  req: Request,
  res: Response
): Promise<Response> {
  const { id } = req.params;
  const where = { where: { id } };
  const { success, statusCode } = await deleteModel(Diagnose, where);
  const message = success ? "Онош устгагдлаа!" : "Онош устгахад алдаа гарлаа!";
  const responseData = {
    success,
    statusCode,
    message,
  };
  return res.status(200).json(responseData);
}

export async function getDiagnoseSeeds(
  req: Request,
  res: Response
): Promise<Response> {
  const courseSeeds = createRandomCourses(100);
  return res.status(200).json(courseSeeds);
}
