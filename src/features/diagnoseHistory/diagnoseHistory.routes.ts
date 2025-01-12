import { Router, Express } from 'express'
import authenticate, { authorization } from '../../common/auth/authenticate'

import {
    getDiagnoseHistories,
    getDiagnoseHistoryById,
    addDiagnoseHistory,
    deleteDiagnoseHistory,
    editDiagnoseHistoryById,
    getPatientDiagnoseHistories,
    deleteDiagnoseHistories,
} from './diagnoseHistory.controller'
const router = Router()

router
    .route('/')
    .post(authenticate, authorization('crud', 'editor'), addDiagnoseHistory)
router
    .route('/')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getDiagnoseHistories
    )
router
    .route('/:id')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getDiagnoseHistoryById
    )
router
    .route('/patient/:id')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getPatientDiagnoseHistories
    )
router
    .route('/:id')
    .put(authenticate, authorization('crud', 'editor'), editDiagnoseHistoryById)
router
    .route('/:id')
    .delete(authenticate, authorization('crud', 'editor'), deleteDiagnoseHistory)
router
    .route('/')
    .delete(
        authenticate,
        authorization('crud', 'editor'),
        deleteDiagnoseHistories
    )

export function diagnoseHistoryRoutes(app: Express) {
    app.use('/api/v1/diagnoseHistory', router)
}
