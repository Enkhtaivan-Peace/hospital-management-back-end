import { NextFunction ,Express,Response } from 'express'

function responseHandler(req:any, res:  Response, next:NextFunction) {
  
    next()
}


export default function response(app: Express) {
    app.use(responseHandler)
}