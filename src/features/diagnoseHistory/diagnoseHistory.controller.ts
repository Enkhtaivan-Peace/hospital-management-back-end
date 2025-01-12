import { Request, Response } from 'express'
import { prepareRequest, TOptional } from '../../common/request/request.utils'
import asyncHandler from 'express-async-handler'

import {
    deleteModel,
    getModel,
    getModels,
    saveModel,
    updateModel,
} from '../../utils/crud'

import { DiagnoseHistory } from './diagnoseHistory.model'
import { Diagnose } from '../diagnose/diagnose.model'
import { DiagnoseEurope } from '../diagnoseEurope/diagnoseEurope.model'
import { Patient } from '../patient/patient.model'

export const getDiagnoseHistories = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const queryOBJ = { ...req.query }
        const patientId = req?.body?.patientId
        const diagnoseId = req?.body?.diagnoseId
        const diagnoseEuropeId = req?.body?.diagnoseEuropeId
        const withExtra = req?.body?.withExtra as boolean
        // pagination зөв тооцоолоход options обьект хэрэг болно.
        const options: TOptional = {}
        // if (patientId) {
        //   options["where"] = {
        //     patientId,
        //   };
        // }
        // if (diagnoseId) {
        //   options["where"] = {
        //     diagnoseId,
        //   };
        // }
        // if (diagnoseEuropeId) {
        //   options["where"] = {
        //     diagnoseEuropeId,
        //   };
        // }

        const { query, paginate } = await prepareRequest(
            queryOBJ,
            DiagnoseHistory,
            options
        )

        // query["include"] = [
        //   {
        //     model: Patient,
        //     attributes: ["id", "name", "registerNumber"],
        //   },
        // ];
        // if (patientId) {
        //   query["where"] = {
        //     patientId,
        //   };
        // }

        // if (diagnoseId) {
        //   query["where"] = {
        //     diagnoseId,
        //   };
        // }
        // if (diagnoseEuropeId) {
        //   query["where"] = {
        //     diagnoseEuropeId,
        //   };
        // }

        // if (withExtra) {
        //   query["include"] = [
        //     {
        //       model: Patient,
        //       // attributes: ["name"],
        //     },
        //   ];
        // }

        const { data, success, statusCode, message } = await getModels(
            DiagnoseHistory,
            query
        )
        const responseData = {
            success,
            message,
            data,
            paginate,
        }

        return res.status(statusCode).json(responseData)
    }
)

export const getDiagnoseHistoryById = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { id } = req.params
        const where = { where: { id } }
        const { data, success, statusCode } = await getModel(
            DiagnoseHistory,
            where
        )
        const message = success
            ? 'Оношийн түүхийн дэлгэрэнгүй'
            : 'Оношийн түүхийн дэлгэрэнгүйг авахад алдаа гарлаа!'
        const responseData = { success, message, data }
        return res.status(statusCode).json(responseData)
    }
)

export const getPatientDiagnoseHistories = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { id } = req.params
        const queryOBJ = { ...req.query }
        const { query, paginate } = await prepareRequest(
            queryOBJ,
            DiagnoseHistory,
            {
                where: { patientId: +id },
            }
        )
        query['where'] = {
            patientId: id,
        }
        query['include'] = [
            {
                model: Diagnose,
                attributes: ['name'],
            },
            {
                model: DiagnoseEurope,
                attributes: ['name'],
            },
        ]

        query['attributes'] = {
            exclude: ['diagnoseId', 'diagnoseEuropeId', 'patientId', 'updatedAt'],
        }

        const { data, success, statusCode } = await getModels(
            DiagnoseHistory,
            query
        )

        const message = success
            ? 'Оношийн түүхийн дэлгэрэнгүй'
            : 'Оношийн түүхийн дэлгэрэнгүйг авахад алдаа гарлаа!'
        const responseData = {
            success,
            message,
            data,
            paginate,
        }
        return res.status(statusCode).json(responseData)
    }
)

export const addDiagnoseHistory = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const newHistory = req.body

        const { data, success, statusCode } = await saveModel(
            DiagnoseHistory,
            newHistory
        )
        const message = success
            ? 'Оношийн түүх амжилттай нэмлээ!'
            : 'Оношийн түүх нэмэх үйлдэл амжилтгүй!'
        const responseData = {
            data,
            message,
            success,
            statusCode,
        }
        return res.status(statusCode).json(responseData)
    }
)

export const editDiagnoseHistoryById = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { id } = req.params
        const where = { where: { id } }
        const editedExamination = { ...req.body }
        const { success, statusCode, message } = await updateModel(
            DiagnoseHistory,
            where,
            editedExamination
        )
        const responseData = { success, message }
        return res.status(statusCode).json(responseData)
    }
)

export const deleteDiagnoseHistory = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { id } = req.params
        const where = { where: { id } }
        const { success, statusCode } = await deleteModel(DiagnoseHistory, where)
        const message = success
            ? 'Оношийн түүх устгагдлаа!'
            : 'Оношийн түүх устгахад алдаа гарлаа!'
        const responseData = {
            success,
            statusCode,
            message,
        }
        return res.status(statusCode).json(responseData)
    }
)

export const deleteDiagnoseHistories = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { diagnoseId } = req.query

        const hariu = await DiagnoseHistory.destroy({
            where: {
                diagnoseId,
            },
        })

        const message = hariu
            ? 'Оношийн түүхүүд устгагдлаа!'
            : 'Оношийн түүхүүд устгахад алдаа гарлаа!'
        const responseData: any = {
            success: hariu === 0,
            statusCode: hariu === 0 ? 500 : 200,
            message,
        }

        return res.status(responseData.statusCode).json(responseData)
    }
)
