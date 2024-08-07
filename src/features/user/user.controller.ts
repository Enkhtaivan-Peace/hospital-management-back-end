import { Request, Response } from 'express'
import { createRandomUsers } from '../../utils/seed'
import asyncHandler from 'express-async-handler'
import { User } from './user.model'
import { getModel, getModels, saveModel } from '../../utils/crud'
import { comparePassword } from '../../common/auth/bcrypt'
import JwtUtils from '../../common/auth/jwt'
import { cookieOption, endUserCookieResponse } from '../../common/cookie/cookie.utils'
import { prepareRequest } from '../../common/request/request.utils'

export const getUsers = asyncHandler(async (req: Request, res: Response): Promise<any> => {
    const queryObj = {...req.query}
    const { query, paginate } = await prepareRequest(queryObj, User)
    console.log(query)
    const where = { ...query,attributes: { exclude: ['password'] } }
    const { data, success, statusCode } = await getModels(User, where)
    const responseData = { success, statusCode, data, paginate }
    return res.status(200).json(responseData)
})

export const getUserById =  asyncHandler(async (req: Request, res: Response): Promise<any> => {
    const { id } = req.params
    const where = { where: { id },  attributes: { exclude: ['password']}}
    const { data, success, statusCode, message } = await getModel(User, where)
    const responseData = { success, statusCode, message: success ? 'дэлгэрэнгүй': message, data }
    return res.status(statusCode).json(responseData)
})


export const addUser = asyncHandler(async (req: Request, res: Response): Promise<any> =>  {
    const { body } = req
    const { success, statusCode } = await saveModel(User, {...body})
    console.log(success, statusCode)
    const responseData = { success, statusCode , message: 'Хэрэглэгч Амжилттай нэмлээ!' }
    return res.status(201).json(responseData)
})

export const editUserById = asyncHandler(async (req: Request, res: Response): Promise<any> =>  {
    const { id } = req.params
    await User.update({ ...req.body }, { where: { id } })
    const updatedDog: User | null = await User.findByPk(id)
    return res.status(200).json(updatedDog)
})

export const deleteUser =  asyncHandler(async(req: Request, res: Response): Promise<any> => {
    const { id } = req.params
    const deletedDog: User | null = await User.findByPk(id)
    await User.destroy({ where: { id } })
    return res.status(200).json(deletedDog)
})

export const getUserSeeds = asyncHandler(async(req:Request, res: Response):Promise<any> => {
    const userSeeds = createRandomUsers(100)
    return res.status(200).json(userSeeds)
})

export const loginUser = asyncHandler(async (req:Request, res: Response) :Promise<any> => {
    const { email, password } = req.body
    if (!email || !password) throw new Error('Имэйл эсвэл нууц үг илгээгээгүй байна')
    const where = { where: { email: email } }
    const user = await getModel(User, where)
    console.log('user', user)
    if(user.statusCode === 404) {
        return res.status(404).json({ message: 'ийм хэрэглэгч байхгүй' })
    }

    if (!user.success) throw new Error('ene yu we' + user.message)
   
    const isValidPassword = await comparePassword(password, user.data.password)
   
    //jwt token руу хэрэглэгчийн мэдээллийг шигтгэж өгч бна
    const tokenPayload = {
        id: user.data.id,
        name: user.data.name,
        email: user.data.email,
    }
   
    const token = isValidPassword ? JwtUtils.createToken(tokenPayload) : null
    const refreshToken = isValidPassword ? JwtUtils.createRefreshToken(tokenPayload) : null
    const statusCode = isValidPassword ? 200 : 400
    const responseData = {
        success: isValidPassword ? true : false,
        message: isValidPassword ? 'Хэрэглэгч системд нэвтэрлээ' : 'Нууц үгээ зөв оруулна уу',
        token
    }

    req.cookies.userRefreshToken = refreshToken
    res.cookie('userRefreshToken', refreshToken, cookieOption)
    res.cookie('userLoginToken', token, cookieOption)
    return res.status(statusCode).json(responseData)
})

export const refresh = async (req:Request, res: Response): Promise<any> => {
    try{
        // const refreshToken = req.cookies['userRefreshToken'] ажиллахгүй бна
        const refreshToken = req.body.refreshToken
        console.log(refreshToken)
        const decodedRefreshToken:any = await JwtUtils.verifyRefresh(refreshToken)
        const payloadRefreshToken = {
            id: decodedRefreshToken.id,
            name: decodedRefreshToken.name,
            email: decodedRefreshToken.email
        }
        console.log(decodedRefreshToken)
        if(!decodedRefreshToken) {
            return res.status(401).json({ message: 'tokenPayload байхгүй' })
        }
        const newToken = JwtUtils.createToken(payloadRefreshToken)
        console.log(newToken)
        res.cookie('userLoginToken', newToken, cookieOption)
        return res.status(200).json({ message: 'токен шинэчлэгдлээ!' })
    }catch(e: any){
        return res.status(401).json({ message: 'no refresh token found' })
    }
}

export const logoutUser = asyncHandler(async (req:Request, res: Response): Promise<any> => {
    await endUserCookieResponse(res, 200, 'Хэрэглэгч системээс гарлаа!')
})