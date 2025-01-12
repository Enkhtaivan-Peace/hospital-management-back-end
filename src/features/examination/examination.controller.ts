import { Request, Response } from 'express'
import { prepareRequest } from '../../common/request/request.utils'
import asyncHandler from 'express-async-handler'

import {
    deleteModel,
    getModel,
    getModels,
    saveModel,
    updateModel,
} from '../../utils/crud'

import { Examination } from './examination.model'
import { Patient } from '../patient/patient.model'

export const getExaminations = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const queryOBJ = { ...req.query }
        const { query, paginate } = await prepareRequest(queryOBJ, Examination)

        // query["include"] = [
        //   {
        //     model: Patient,
        //     attributes: ["id", "name", "registerNumber"],
        //   },
        // ];
        const { data, success, statusCode, message } = await getModels(
            Examination,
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

export const getExaminationById = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { id } = req.params
        const where = { where: { id } }
        const { data, success, statusCode } = await getModel(Examination, where)
        const message = success
            ? 'Шинжилгээний дэлгэрэнгүй'
            : 'Шинжилгээний дэлгэрэнгүйг авахад алдаа гарлаа!'
        const responseData = { success, message, data }
        return res.status(statusCode).json(responseData)
    }
)

export const addExamination = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const newPatient = req.body
        const { data, success, statusCode } = await saveModel(
            Examination,
            newPatient
        )
        const message = success
            ? 'Шинжилгээ амжилттай нэмлээ!'
            : 'Шинжилгээ нэмэх үйлдэл амжилтгүй!'
        const responseData = {
            data,
            message,
            success,
            statusCode,
        }
        return res.status(statusCode).json(responseData)
    }
)

export const editExaminationById = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { id } = req.params
        const where = { where: { id } }
        const editedExamination = { ...req.body }
        const { success, statusCode, message } = await updateModel(
            Examination,
            where,
            editedExamination
        )
        const responseData = { success, message }
        return res.status(statusCode).json(responseData)
    }
)

export const deleteExamination = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { id } = req.params
        const where = { where: { id } }
        const { success, statusCode } = await deleteModel(Examination, where)
        const message = success
            ? 'Шинжилгээ устгагдлаа!'
            : 'Шинжилгээг устгахад алдаа гарлаа!'
        const responseData = {
            success,
            statusCode,
            message,
        }
        return res.status(statusCode).json(responseData)
    }
)
