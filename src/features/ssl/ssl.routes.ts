import { Router, Express } from 'express'
import authenticate, { authorization } from '../../common/auth/authenticate'
import {
    addSsl,
    deleteSslById,
    editSslById,
    getSslById,
    getSslList,
} from './ssl.controller'

const router = Router()

router.route('/').get(authenticate, authorization('super-admin'), getSslList)
router
    .route('/:id')
    .get(authenticate, authorization('super-admin'), getSslById)
router
    .route('/:id')
    .put(authenticate, authorization('super-admin'), editSslById)
router.route('/').post(authenticate, authorization('super-admin'), addSsl)
router
    .route('/')
    .delete(authenticate, authorization('super-admin'), deleteSslById)
export function sslRoutes(app: Express) {
    app.use('/api/v1/ssl', router)
}
