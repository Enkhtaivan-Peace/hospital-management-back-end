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
import { createRandomCourses } from '../../utils/seed'
import { slugger } from '../../utils/string'
import { Diagnose } from './diagnose.model'

export const getDiagnoses = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const queryOBJ = { ...req.query }
        const { query, paginate } = await prepareRequest(queryOBJ, Diagnose)
        const { data, success, statusCode, message } = await getModels(
            Diagnose,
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

export const getDiagnoseById = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { id } = req.params
        const where = { where: { id } }
        const { data, success, statusCode } = await getModel(Diagnose, where)
        const message = success
            ? 'Онош дэлгэрэнгүй'
            : 'Онош дэлгэрэнгүйг авахад алдаа гарлаа!'
        const responseData = { success, message, data }
        return res.status(statusCode).json(responseData)
    }
)

export const addDiagnose = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const newDiagnose = req.body
        const { data, success, statusCode } = await saveModel(
            Diagnose,
            newDiagnose
        )
        const message = success
            ? 'Онош амжилттай нэмлээ!'
            : 'Онош нэмэх үйлдэл амжилтгүй!'
        const responseData = {
            data,
            message,
            success,
            statusCode,
        }
        return res.status(statusCode).json(responseData)
    }
)

export const editDiagnoseById = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { id } = req.params
        const where = { where: { id } }
        const editedDiagnose = { ...req.body }

        const { success, statusCode } = await updateModel(
            Diagnose,
            where,
            editedDiagnose
        )

        const message = success ? 'Онош засагдлаа!' : 'Онош засахад алдаа гарлаа!'
        const responseData = { success, message }
        console.log(Object.keys(editedDiagnose).length === 0)
        return res
            .status(Object.keys(editedDiagnose).length === 0 ? 400 : statusCode)
            .json({
                success,
                message,
                data: {},
            })
    }
)

export const deleteDiagnose = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { id } = req.params
        const where = { where: { id } }
        const { success, statusCode } = await deleteModel(Diagnose, where)
        const message = success
            ? 'Онош устгагдлаа!'
            : 'Онош устгахад алдаа гарлаа!'
        const responseData = {
            success,
            statusCode,
            message,
        }
        return res.status(statusCode).json(responseData)
    }
)

export async function getDiagnoseSeeds(
    req: Request,
    res: Response
): Promise<Response> {
    const courseSeeds = [
        {
            id: 1,
            name: 'зүрх',
            description:
        ' ийм байдалтай байсан, ийм зовиуртай гэх мэт нэмэлт тайлбар бичнэ',
            createdAt: '2024-08-07T06:44:46.000Z',
            updatedAt: '2024-08-07T07:46:51.000Z',
            deletedAt: null,
        },
        {
            id: 2,
            name: 'уушиг',
            description: 'уушигны оноштой холбоотой тайлбар',
            createdAt: '2024-08-07T06:47:57.000Z',
            updatedAt: '2024-08-07T06:47:57.000Z',
            deletedAt: null,
        },
        {
            id: 3,
            name: 'ходоод',
            description: 'ходоодны оноштой холбоотой тайлбар',
            createdAt: '2024-08-07T06:57:24.000Z',
            updatedAt: '2024-08-07T07:29:38.000Z',
            deletedAt: null,
        },
    ]
    return res.status(200).json(courseSeeds)
}
