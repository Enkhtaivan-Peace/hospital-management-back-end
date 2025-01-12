import { NextFunction, Request, Response } from 'express'
import asyncHandler from 'express-async-handler'
import { comparePassword, hashPassword } from '../../common/auth/bcrypt'
import JwtUtils from '../../common/auth/jwt'
import {
    cookieGlobals,
    cookieOption,
    endAdminCookieResponse,
} from '../../common/cookie/cookie.utils'
import { prepareRequest } from '../../common/request/request.utils'
import {
    deleteModel,
    getModel,
    getModels,
    restoreModel,
    saveModel,
    updateModel,
} from '../../utils/crud'
import { createRandomAdmins } from '../../utils/seed'
import { Admin } from './admin.model'

export const getAdmins = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const queryObj = { ...req.query }
        const { query, paginate } = await prepareRequest(queryObj, Admin)
        const where = { ...query, attributes: { exclude: ['password'] } }
        const { data, success, statusCode } = await getModels(Admin, where)
        const responseData = { success, statusCode, data, paginate }
        return res.status(200).json(responseData)
    }
)

export const getAdminById = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { id } = req.params
        const where = { where: { id }, attributes: { exclude: ['password'] } }
        const { data, success, statusCode, message } = await getModel(Admin, where)
        // const ddd = await getModel(Admin, where)
        const responseData = {
            success,
            statusCode,
            message: success ? 'дэлгэрэнгүй' : message,
            data,
        }
        // console.log('responseData',responseData)
        return res.status(statusCode).json(responseData)
    }
)

// export async function addAdmin(req: Request, res: Response, next:NextFunction): Promise<any>  {
//     try {
//         const { body } = req
//         if( !body.name || !body.email || !body.password ) {
//             return res.status(400).json({ success:false,
//                  statusCode: 400,
//                  message: 'Өгөгдөлөө бүрэн оруулна уу'
//             })
//         }
//         const { success, statusCode, data } = await saveModel(Admin, {...body} )
//         const responseData = { success, statusCode , message: 'Амжилттай нэмлээ!' }
//         return res.status(201).json(responseData)
//     } catch ( error ) {
//         const { message, value, statusCode } = calcError(error)
//         const responseData = { success: false, message,  value}
//         return res.status(statusCode).json( responseData )
//     }
// }

export const addAdmin = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { body } = req
        const { success, statusCode } = await saveModel(Admin, { ...body })
        const responseData = {
            success,
            statusCode,
            message: 'Админ Амжилттай нэмлээ!',
        }
        return res.status(201).json(responseData)
    }
)

export const editAdminById = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { id } = req.params
        const where = { where: { id }, attributes: { exclude: ['password'] } }
        const { success, statusCode } = await updateModel(Admin, where, req.body)
        const { data } = await getModel(Admin, where)
        const responseData = {
            success,
            statusCode,
            message: 'Амжилттай заслаа!',
            data,
        }
        return res.status(200).json(responseData)
    }
)

export const deleteAdmin = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { id } = req.params
        const where = { where: { id } }
        const { success, statusCode, message } = await deleteModel(Admin, where)
        const responseData = {
            success,
            statusCode,
            message,
        }
        return res.status(statusCode).json(responseData)
    }
)

export const restoreDeletedAdmin = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { id } = req.params
        const where = { where: { id } }
        const { success, statusCode, message, restoredModel } = await restoreModel(
            Admin,
            where
        )
        const responseData = {
            success,
            statusCode,
            message,
            restoredModel,
        }
        return res.status(statusCode).json(responseData)
    }
)

export const adminLogin = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { email, password } = req.body

        if (!email || !password)
            throw new Error('Имэйл эсвэл нууц үг илгээгээгүй байна')
        const where = { where: { email: email } }
        const admin = await getModel(Admin, where)
        if (!admin.success) throw new Error(admin.message)

        const isValidPassword = await comparePassword(
            password,
            admin.data.password
        )
        const tokenPayload = {
            id: admin.data.id,
            name: admin.data.name,
            email: admin.data.email,
            role: admin.data.role,
        }
        // console.log('tokenPayload',tokenPayload)
        const token = isValidPassword ? JwtUtils.createToken(tokenPayload) : null

        const responseData = {
            success: isValidPassword ? true : false,
            statusCode: isValidPassword ? 200 : 400,
            message: isValidPassword
                ? 'Системд нэвтэрлээ'
                : 'Нууц үгээ зөв оруулна уу',
            token,
        }
        console.log('statusCode:', responseData?.statusCode)
        return res
            .status(responseData.statusCode)
            .cookie(cookieGlobals.adminLoginToken, token, cookieOption)
            .json(responseData)
    }
)

export const logout = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<any> => {
    await endAdminCookieResponse(res, 200, 'Системээс гарлаа!')
}

export const changeAdminPassword = asyncHandler(
    async (req: Request, res: Response): Promise<any> => {
        const { newPassword, id } = req.body

        if (!newPassword || newPassword.length < 6) {
            return res
                .status(400)
                .json({ message: 'New password must be at least 6 characters' })
        }

        const hashedPassword = await hashPassword(newPassword)
        await Admin.update({ password: hashedPassword }, { where: { id } })

        res.status(200).json({ message: 'Password changed successfully' })
    }
)

export async function getAdminSeeds(
    req: Request,
    res: Response
): Promise<Response> {
    const userSeeds = createRandomAdmins(10)
    return res.status(200).json(userSeeds)
}
