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

import { TanHistory } from './tanHistory.model'
import { Tan } from '../tan/tan.model'
import { Patient } from '../patient/patient.model'

export const getTanHistories = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const queryOBJ = { ...req.query }
        const { query, paginate } = await prepareRequest(queryOBJ, TanHistory)

        query['include'] = [
            {
                model: Patient,
                attributes: ['id', 'name', 'registerNumber'],
            },
        ]
        const { data, success, statusCode, message } = await getModels(
            TanHistory,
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

export const getTanHistoryById = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { id } = req.params
        const where = { where: { id } }
        const { data, success, statusCode } = await getModel(TanHistory, where)
        const message = success
            ? 'Тан уусан түүхийн дэлгэрэнгүй'
            : 'Тан уусан түүхийн дэлгэрэнгүйг авахад алдаа гарлаа!'
        const responseData = { success, message, data }
        return res.status(statusCode).json(responseData)
    }
)

export const getPatientTanHistories = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { id } = req.params
        const queryOBJ = { ...req.query }
        const { query, paginate } = await prepareRequest(queryOBJ, TanHistory)
        query['where'] = {
            patientId: id,
        }
        query['include'] = [
            {
                model: Tan,
                attributes: ['id', 'name'],
            },
        ]

        const { data, success, statusCode } = await getModels(TanHistory, query)
        const message = success
            ? 'Тан уусан түүхийн дэлгэрэнгүй'
            : 'Тан уусан түүхийн дэлгэрэнгүйг авахад алдаа гарлаа!'
        const formattedData = formatTanHistories(data)
        const responseData = { success, message, data: formattedData, paginate }
        return res.status(statusCode).json(responseData)
        // console.log(queryOBJ.sort);
        // const page = 1; // Current page number
        // const pageSize = 10; // Number of items per page
        // const offset = (page - 1) * pageSize; // Calculate offset

    // Assuming TanHistory is your Sequelize model
    // TanHistory.findAll({
    //   where: {
    //     // Apply any filters if needed, e.g., patientId
    //     patientId: 20,
    //   },
    //   attributes: ["id", "desc", "tanId", "createdAt"],
    //   include: [
    //     {
    //       model: Tan, // Assuming Tan is associated with TanHistory
    //       attributes: ["name"], // Include tan name
    //     },
    //   ],
    //   order: [["createdAt", "ASC"]], // Sort by createdAt date
    //   limit: pageSize, // Limit the results per page
    //   offset: offset, // Offset for pagination
    // })
    //   .then((results) => {
    //     // Process the results to group by date
    //     const formattedData = formatTanHistories(results);
    //     return res.status(200).json({ data: formattedData });
    //   })
    //   .catch((e: any) => {
    //     return res
    //       .status(500)
    //       .json({ success: false, message: "алдаа гарлаа" });
    //   });
    }
)

export const addTanHistory = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const newHistory = req.body

        const { data, success, statusCode } = await saveModel(
            TanHistory,
            newHistory
        )
        const message = success
            ? 'Тан уусан түүх амжилттай нэмлээ!'
            : 'Тан уусан түүх нэмэх үйлдэл амжилтгүй!'
        const responseData = {
            data,
            message,
            success,
            statusCode,
        }
        return res.status(statusCode).json(responseData)
    }
)

export const editTanHistoryById = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { id } = req.params
        const where = { where: { id } }
        const editedExamination = { ...req.body }
        const { success, statusCode, message } = await updateModel(
            TanHistory,
            where,
            editedExamination
        )
        const responseData = { success, message }
        return res.status(statusCode).json(responseData)
    }
)

export const deleteTanHistory = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { id } = req.params
        const where = { where: { id } }
        const { success, statusCode } = await deleteModel(TanHistory, where)
        const message = success
            ? 'Тан уусан түүх устгагдлаа!'
            : 'Тан уусан түүх устгахад алдаа гарлаа!'
        const responseData = {
            success,
            statusCode,
            message,
        }
        return res.status(statusCode).json(responseData)
    }
)

// Helper function to format the tanHistories data by date
function formatTanHistories(tanHistories: any) {
    return tanHistories.reduce((acc: any, tanHistory: any) => {
    // Extract the date part from the createdAt field
        const date = new Date(tanHistory.createdAt).toISOString().split('T')[0]

        // If the date doesn't exist in the accumulator, create an empty array
        if (!acc[date]) {
            acc[date] = []
        }

        // Push the current tanHistory into the array for the specific date
        acc[date].push({
            id: tanHistory.id,
            desc: tanHistory.desc,
            rangeType: tanHistory.rangeType,
            tanTime: tanHistory.tanTime,
            daruulga: tanHistory.daruulga,
            beforeFood: tanHistory.beforeFood,
            tan: {
                id: tanHistory.tanId,
                name: tanHistory.tan.name,
            },
            createdAt: tanHistory.createdAt,
        })

        return acc
    }, {}) // Initialize the accumulator as an empty object
}
