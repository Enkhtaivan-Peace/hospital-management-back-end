import { Request, Response, NextFunction } from 'express'
import { endAdminCookieResponse } from '../cookie/cookie.utils'
import JWT from './jwt'
import { getModel } from '../../utils/crud'
import { Admin } from '../../features/admin/admin.model'
import { User } from '../../features/user/user.model'
import { Role } from './type'

function authenticate(req: Request, res: Response, next: NextFunction): void {
    const authHeader = req.headers.authorization
    let token: null | string = null
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        res.status(401).json({
            statusCode: 401,
            message: 'Token дамжуулна уу!',
        })
        return
    }
    token = authHeader.split(' ')[1]
    JWT.verifyToken(token!)
        .then((decoded: Record<string, unknown>) => {
            req.body.authData = decoded
            // console.log(decoded);
            checkLoggedUser(decoded)
                .then((checkedUser) => {
                    const { isAdminUser, loggedUser } = checkedUser
                    const role: Role = isAdminUser
                        ? loggedUser?.data?.role
                        : 'simple-user'
                    req.body.loggedAdminOrUserId = loggedUser.data.id
                    req.body.loggedAdminOrUserRole = role
                })
                .then(() => {
                    next()
                })
                .catch((e) => {
                    console.log(e)
                    res.status(500).json({ message: 'Алдаа гарлаа' })
                })
        })
        .catch(async () => {
            await endAdminCookieResponse(
                res,
                401,
                'Токений хугацаа дууссан эсвэл буруу токен дамжуулсан байна!'
            )
        })
}

async function checkLoggedUser(
    decodedToken: any
): Promise<any | null | undefined> {
    // console.log("decodedToken", decodedToken);
    const loggedUserModel = 'role' in decodedToken ? Admin : User
    const where = { where: { id: decodedToken.id } }
    const loggedUser = await getModel(loggedUserModel, where)

    return { isAdminUser: 'role' in decodedToken, loggedUser }
}

export function authorization(...roles: Role[]) {
    return (req: Request, res: Response, next: NextFunction) => {
        const loggedAdminOrUserRole: Role = req.body.loggedAdminOrUserRole
        if (loggedAdminOrUserRole !== 'super-admin') {
            if (!roles.includes(loggedAdminOrUserRole)) {
                res.status(403).json({
                    message:
            'Таны эрх [' +
            loggedAdminOrUserRole +
            ' ]. Энэ үйлдлийг хийхэд эрх хүрэлцэхгүй',
                })
                return
            }
        }
        next()
    }
}

// export function acceptableUsers(acceptedUsers: string[]) {
//   return (req: Request, res: Response, next: NextFunction) => {
//     if (acceptedUsers.length === 0) {
//       res.status(403).json({
//         message: "Таны эрх [" + " ]. Энэ үйлдлийг хийхэд эрх хүрэлцэхгүй",
//       });
//       return;
//     }
//     next();
//   };
// }

export default authenticate
