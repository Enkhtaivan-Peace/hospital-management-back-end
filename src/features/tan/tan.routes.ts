import { Router, Express } from 'express'
import authenticate, { authorization } from '../../common/auth/authenticate'

import {
    getTans,
    getTanById,
    addTan,
    deleteTan,
    editTanById,
} from './tan.controller'
const router = Router()

router.route('/').post(authenticate, authorization('crud', 'editor'), addTan)
router
    .route('/')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getTans
    )
router
    .route('/:id')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getTanById
    )
router
    .route('/:id')
    .put(authenticate, authorization('crud', 'editor'), editTanById)
router
    .route('/:id')
    .delete(authenticate, authorization('crud', 'editor'), deleteTan)

export function tanRoutes(app: Express) {
    app.use('/api/v1/tan', router)
}
