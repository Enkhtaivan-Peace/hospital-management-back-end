import { Express, NextFunction, Request, Response } from 'express'
import { calcError, uncaughtException, unhandledRejection } from './error.utils'

function errorHandler(err:any, req:Request, res:Response, next:NextFunction) {
    const error = { ...err }
    const generatedError = calcError(error)
    if (generatedError)
        res.status(generatedError.statusCode || 500).json({
            success: false,
            statusCode: generatedError.statusCode || 500,
            message: generatedError.message
        })
}

export function error(app:Express) {
    app.use(errorHandler)
    process.on('unhandledRejection', unhandledRejection)
    process.on('uncaughtException', uncaughtException)
}