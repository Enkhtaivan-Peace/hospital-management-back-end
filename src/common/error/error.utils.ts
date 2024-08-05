export function unhandledRejection(error: any) {
    // const { name, message, errors } = error
    const generatedError = calcError(error)
    throw new Error(generatedError.message)
}

export function uncaughtException(error: any, origin: any) {
    console.log('uncaughtException', error)
    const generatedError = calcError(error)
    throw new Error(generatedError.sqlMessage)
}

export function calcError(error: any) {
    console.log('erNUM:aaaaaaaaaaaaaa', error)
    if (error === 'read ECONNRESET') {
        console.log('bbbb', error.code)
        error.message = 'Redis not connected!!!'
        error.statusCode = 500
        return error
    }
    if (error.name === 'JsonWebTokenError' && error.message === 'invalid token') {
        error.message = 'Буруу токен дамжуулсан байна!'
        error.statusCode = 400
        return error
    }
    if (error.name === 'JsonWebTokenError' && error.message === 'jwt malformed') {
        error.message = 'Энэ үйлдлийг хийхийн тулд нэвтрэх token хэрэгтэй!'
        error.statusCode = 500
        return error
    }
    if (error.name === 'TokenExpiredError' && error.message === 'jwt expired') {
        error.message = 'Token-ний хугацаа дууссан байна! Дахин нэвтэрнэ үү'
        error.statusCode = 500
        return error
    }
    if (error.name === 'SequelizeUniqueConstraintError') {
        const errorItem = getErrorItem(error.errors)
        errorItem.statusCode = 400
        return errorItem
    }
    if (error.name === 'SequelizeValidationError') {
        const errorItem = getErrorItem(error.errors)
        errorItem.statusCode = 400
        return errorItem
    }
    if (error.name === 'SequelizeDatabaseError') {
        if (error.original.code === 'ER_BAD_FIELD_ERROR') {
            console.log('original', error.original)
            const code = error.original.code
            const sqlMessage = error.original.sqlMessage

            return {
                code,
                sqlMessage,
            }
        }
    }
    return error
}

type ErrorItemT = {
  message: string;
  path: string;
  value: string;
  statusCode?: number;
};

function getErrorItem(errors: Array<any>) {
    const item: ErrorItemT = {
        message: '',
        path: '',
        value: '',
    }
    for (const error of errors) {
        (item.message = error.message),
        (item.path = error.path),
        (item.value = error.value)
    }
    return item
}
