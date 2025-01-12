import { Request, Response } from 'express'
import asyncHandler from 'express-async-handler'
import { ManageService } from './manage.service'

export const getManageById = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { data, success, statusCode, message } =
      await ManageService.getManageById(req)
        return res.status(statusCode).json({ message, data })
    }
)

export const editManageById = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { success, statusCode } = await ManageService.editManageById(req)
        return res.status(statusCode).json({ success })
    }
)
