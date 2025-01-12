import { Router, Express } from 'express'
import authenticate, { authorization } from '../../common/auth/authenticate'
import {
    getDiagnoses,
    getDiagnoseById,
    addDiagnose,
    deleteDiagnose,
    editDiagnoseById,
    getDiagnoseSeeds,
} from './diagnose.controller'
const router = Router()

router
    .route('/')
    .post(authenticate, authorization('crud', 'editor'), addDiagnose)
router
    .route('/')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getDiagnoses
    )
router
    .route('/:id')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getDiagnoseById
    )
router
    .route('/:id')
    .put(authenticate, authorization('crud', 'editor'), editDiagnoseById)
router
    .route('/:id')
    .delete(authenticate, authorization('super-admin'), deleteDiagnose)

export function diagnoseRoutes(app: Express) {
    app.get('/api/v1/diagnoses/seeds', getDiagnoseSeeds)
    app.use('/api/v1/diagnoses', router)
}
