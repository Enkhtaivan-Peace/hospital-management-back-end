import { Request } from 'express'
import { getModel, updateModel } from '../../utils/crud'
import { Manage } from './manage.model'

export const ManageService = {
    getManageById: async (req: Request) => {
        const { id } = req.params
        const where = { where: { id } }
        const { data, success, statusCode, message } = await getModel(
            Manage,
            where
        )
        return { data, success, statusCode, message }
    },

    editManageById: async (req: Request) => {
        const { id } = req.params
        const where = { where: { id } }
        const { success, statusCode } = await updateModel(Manage, where, req.body)
        return { success, statusCode }
    },
}
