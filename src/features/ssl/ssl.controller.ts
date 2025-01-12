import { Request, Response } from 'express'
import asyncHandler from 'express-async-handler'
import { SslService } from './ssl.service'

export const getSslList = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { data, success, statusCode, message, paginate } =
      await SslService.getSslList(req)
        return res.status(statusCode).json({ message, data, paginate })
    }
)

export const getSslById = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { data, success, statusCode, message } = await SslService.getSslById(
            req
        )
        return res.status(statusCode).json({ message, data })
    }
)

export const editSslById = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { success, statusCode } = await SslService.editSslById(req)
        return res.status(statusCode).json({ success })
    }
)

export const addSsl = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { data, success, statusCode } = await SslService.addSsl(req)
        return res.status(statusCode).json({ data, success })
    }
)

export const deleteSslById = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { success, statusCode } = await SslService.deleteSslById(req)
        return res.status(statusCode).json({ success })
    }
)
