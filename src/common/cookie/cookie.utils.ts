import { Response } from 'express'

export const cookieOption = {
    secure: true,
    expires: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
    httpOnly: true
}
export async function endCookieLife() {
    const cookieOption = {
        expires: new Date(Date.now() - 360 * 24 * 60 * 60 * 1000),
        httpOnly: true
    }
    return cookieOption
}

export const cookieGlobals = {
    adminLoginToken : 'admin-login-token',
    userLoginToken: 'user-login-token'
}

export async function endAdminCookieResponse(res: Response,statusCode:number, message: string) {
    const cookieOption = await endCookieLife()
    return res.status(statusCode).cookie(cookieGlobals.adminLoginToken, null, cookieOption).json(
        {
            statusCode,
            message
        })
}

export async function endUserCookieResponse(res: Response, statusCode:number, message: string) {
    const cookieOption = await endCookieLife()
    return res.status(statusCode).cookie(cookieGlobals.userLoginToken, null, cookieOption).json({
        statusCode,
        message
    })
}