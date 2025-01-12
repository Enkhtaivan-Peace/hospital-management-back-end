import { Router, Express } from 'express'
import authenticate, { authorization } from '../../common/auth/authenticate'

import {
    getTanHistories,
    getTanHistoryById,
    addTanHistory,
    deleteTanHistory,
    editTanHistoryById,
    getPatientTanHistories,
} from './tanHistory.controller'
const router = Router()

router
    .route('/')
    .post(authenticate, authorization('crud', 'editor'), addTanHistory)
router
    .route('/')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getTanHistories
    )
router
    .route('/:id')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getTanHistoryById
    )
router
    .route('/patient/:id')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getPatientTanHistories
    )
router
    .route('/:id')
    .put(authenticate, authorization('crud', 'editor'), editTanHistoryById)
router
    .route('/:id')
    .delete(authenticate, authorization('crud', 'editor'), deleteTanHistory)

export function tanHistoryRoutes(app: Express) {
    app.use('/api/v1/tanHistory', router)
}
