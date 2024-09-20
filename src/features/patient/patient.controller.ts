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
import { col, fn, literal, Op, Sequelize } from "sequelize";
import dayjs from "dayjs";

export const getPatients = asyncHandler(
  async (req: Request, res: Response): Promise<any> => {
    const queryOBJ = { ...req.query };

    const { query, paginate } = await prepareRequest(queryOBJ, Patient);

    // query["include"] = [
    //   {
    //     model: Examination,
    //   },
    // ];

    query["include"] = [Examination, Diagnose];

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

// reports
export const getPatientsByMonth = asyncHandler(
  async (req: Request, res: Response): Promise<any> => {
    const query = { ...req.query };
    const minDate = query.min;
    const maxDate = query.max;
    if (!minDate || !maxDate) {
      return res.status(400).json({
        message: "min date болон max date - ийг явуулна уу",
      });
    }

    const patientsByMonth = await Patient.findAll({
      attributes: [
        [fn("DATE_FORMAT", col("createdAt"), "%Y-%m"), "month"], // Format: 'YYYY-MM'
        [fn("COUNT", col("id")), "patientCount"],
      ],
      where: {
        createdAt: {
          [Op.and]: [
            {
              [Op.gte]: new Date(`${minDate}`),
            },
            {
              [Op.lt]: new Date(`${maxDate}`),
            },
          ],
        },
      },
      group: [fn("DATE_FORMAT", col("createdAt"), "%Y-%m")], // Group by month
      order: [[fn("DATE_FORMAT", col("createdAt"), "%Y-%m"), "ASC"]], // Order by month
    });

    const patients = patientsByMonth.map((patient) => ({
      month: patient.getDataValue("month"),
      count: patient.getDataValue("patientCount"),
    }));
    return res.status(200).json({
      data: patients,
    });
  }
);

export const getPatientsMonthByDay = async (req: Request, res: Response) => {
  const query = { ...req.query };
  const date = query.date as string;

  // Validate the provided date
  if (!date || !dayjs(date, "YYYY-MM", true).isValid()) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid date in the format YYYY-MM",
    });
  }

  // Get the first and last day of the specified month
  const startDate = dayjs(date).startOf("month").toDate(); // First day of the month
  const endDate = dayjs(date).endOf("month").toDate(); // Last day of the month

  try {
    // Fetch patient counts grouped by date
    const patientsCount = await Patient.findAll({
      where: {
        createdAt: {
          [Op.gte]: startDate, // Start date (first day of the month)
          [Op.lte]: endDate, // End date (last day of the month)
        },
      },
      attributes: [
        [Sequelize.fn("DATE", Sequelize.col("createdAt")), "date"], // Group by date
        [Sequelize.fn("COUNT", Sequelize.col("id")), "count"], // Count patients per date
      ],
      group: ["date"],
      order: [["date", "ASC"]], // Order by date ascending
    });

    res.json({
      success: true,
      data: patientsCount,
      dates: {
        startDate,
        endDate,
      },
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Error fetching patient data",
      error: error.message,
    });
  }
};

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
