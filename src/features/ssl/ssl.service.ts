import { Request } from 'express'
import {
    deleteModel,
    getModel,
    getModels,
    saveModel,
    updateModel,
} from '../../utils/crud'
import { Ssl } from './ssl.model'
import { prepareRequest } from '../../common/request/request.utils'

export const SslService = {
    getSslList: async (req: Request) => {
        const queryOBJ = { ...req.query }
        const { query, paginate } = await prepareRequest(queryOBJ, Ssl)
        const { data, success, statusCode, message } = await getModels(Ssl, query)
        return { data, success, statusCode, message, paginate }
    },
    getSslById: async (req: Request) => {
        const { id } = req.params
        const where = { where: { id } }
        const { data, success, statusCode, message } = await getModel(Ssl, where)
        return { data, success, statusCode, message }
    },

    editSslById: async (req: Request) => {
        const { id } = req.params
        const where = { where: { id } }
        const { success, statusCode } = await updateModel(Ssl, where, req.body)
        return { success, statusCode }
    },
    addSsl: async (req: Request) => {
        const newSsl = req.body
        const { data, success, statusCode } = await saveModel(Ssl, newSsl)
        return { data, success, statusCode }
    },
    deleteSslById: async (req: Request) => {
        const { id } = req.params
        const where = { where: { id } }
        const { success, statusCode, message } = await deleteModel(Ssl, where)
        return { success, statusCode, message }
    },
}
