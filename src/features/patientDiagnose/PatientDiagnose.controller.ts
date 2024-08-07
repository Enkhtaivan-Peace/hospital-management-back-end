import { Request, Response } from "express";
import { prepareRequest } from "../../common/request/request.utils";
import { getModel, getModels } from "../../utils/crud";
import { PatientDiagnose } from "./PatientDiagnose.model";
import asyncHandler from "express-async-handler";
import { Patient } from "../patient/patient.model";
import { Diagnose } from "../diagnose/diagnose.model";

export const addDiagnosePatient = asyncHandler(
  async (req: Request, res: Response) => {
    try {
      const { patientId, diagnoseId } = req.body;
      const patient = await Patient.findByPk(patientId);
      const diagnose = await Diagnose.findByPk(diagnoseId);

      if (patient && diagnose) {
        await patient.$add("diagnoses", diagnose);
        res.status(200).json({ message: "Diagnose added to patient" });
      } else {
        res.status(404).json({ error: "Patient or Diagnose not found" });
      }
    } catch (error) {
      console.log(error);
      res.status(500).json({ error: "Error adding diagnose to patient" });
    }
  }
);

export const getPatientDiagnoses = asyncHandler(
  async (req: Request, res: Response): Promise<any> => {
    const queryOBJ = { ...req.query };
    const { query, paginate } = await prepareRequest(queryOBJ, PatientDiagnose);
    const { data, success, statusCode, message } = await getModels(
      PatientDiagnose,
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

export const getPatientDiagnosesList = asyncHandler(
  async (req: Request, res: Response): Promise<any> => {
    const { patientId } = req.query;

    if (!patientId) {
      res.status(400).json({ message: "patientId дамжуулна уу" });
    }
    const patient = await Patient.findByPk(+patientId!, {
      include: [Diagnose], // Include the diagnoses in the response
    });
    if (patient) {
      res.status(200).json(patient);
    } else {
      res.status(404).json({ error: "Patient not found" });
    }
  }
);

export const getDiagnosePatientsList = asyncHandler(
  async (req: Request, res: Response): Promise<any> => {
    const { diagnoseId } = req.query;

    if (!diagnoseId) {
      res.status(400).json({ message: "patientId дамжуулна уу" });
    }
    const diagnose = await Diagnose.findByPk(+diagnoseId!, {
      include: [Patient], // Include the diagnoses in the response
    });
    if (diagnose) {
      res.status(200).json(diagnose);
    } else {
      res.status(404).json({ error: "Patient not found" });
    }
  }
);
