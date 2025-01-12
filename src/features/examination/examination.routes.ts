import { Router, Express } from 'express'
import authenticate, { authorization } from '../../common/auth/authenticate'

import {
    getExaminations,
    getExaminationById,
    addExamination,
    deleteExamination,
    editExaminationById,
} from './examination.controller'
const router = Router()

router
    .route('/')
    .post(authenticate, authorization('crud', 'editor'), addExamination)
router
    .route('/')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getExaminations
    )
router
    .route('/:id')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getExaminationById
    )
router
    .route('/:id')
    .put(authenticate, authorization('crud', 'editor'), editExaminationById)
router
    .route('/:id')
    .delete(authenticate, authorization('crud', 'editor'), deleteExamination)

export function examinationRoutes(app: Express) {
    app.use('/api/v1/examinations', router)
}
