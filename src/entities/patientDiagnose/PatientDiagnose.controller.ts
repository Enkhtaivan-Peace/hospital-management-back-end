import { Request, Response } from "express";
import { prepareRequest } from "../../common/request/request.utils";
import { getModels } from "../../utils/crud";
import { PatientDiagnose } from "./PatientDiagnose.model";

export async function getPatientDiagnoses(
  req: Request,
  res: Response
): Promise<Response> {
  const queryOBJ = { ...req.query };
  const { query, paginate } = await prepareRequest(queryOBJ, PatientDiagnose);
  const { data, success, statusCode, message } = await getModels(
    PatientDiagnose,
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
