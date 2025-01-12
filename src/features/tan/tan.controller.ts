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

import { Tan } from './tan.model'
import { Patient } from '../patient/patient.model'

export const getTans = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const queryOBJ = { ...req.query }
        const { query, paginate } = await prepareRequest(queryOBJ, Tan)

        // query["include"] = [
        //   {
        //     model: Patient,
        //     attributes: ["id", "name", "registerNumber"],
        //   },
        // ];
        const { data, success, statusCode, message } = await getModels(Tan, query)
        const responseData = {
            success,
            message,
            data,
            paginate,
        }
        return res.status(statusCode).json(responseData)
    }
)

export const getTanById = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { id } = req.params
        const where = { where: { id } }
        const { data, success, statusCode } = await getModel(Tan, where)
        const message = success
            ? 'Тангийн дэлгэрэнгүй'
            : 'Тангийн дэлгэрэнгүйг авахад алдаа гарлаа!'
        const responseData = { success, message, data }
        return res.status(statusCode).json(responseData)
    }
)

export const addTan = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const newPatient = req.body
        const { data, success, statusCode } = await saveModel(Tan, newPatient)
        const message = success
            ? 'Тан амжилттай нэмлээ!'
            : 'Тан нэмэх үйлдэл амжилтгүй!'
        const responseData = {
            data,
            message,
            success,
            statusCode,
        }
        return res.status(statusCode).json(responseData)
    }
)

export const editTanById = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { id } = req.params
        const where = { where: { id } }
        const editedTan = { ...req.body }
        const { success, statusCode, message } = await updateModel(
            Tan,
            where,
            editedTan
        )
        const responseData = { success, message }
        return res.status(statusCode).json(responseData)
    }
)

export const deleteTan = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { id } = req.params
        const where = { where: { id } }
        const { success, statusCode } = await deleteModel(Tan, where)
        const message = success ? 'Тан устгагдлаа!' : 'Тан устгахад алдаа гарлаа!'
        const responseData = {
            success,
            statusCode,
            message,
        }
        return res.status(statusCode).json(responseData)
    }
)
