import { Router, Express } from 'express'
import authenticate, { authorization } from '../../common/auth/authenticate'
import {
    getEuropeDiagnoses,
    getEuropeDiagnoseById,
    addEuropeDiagnose,
    deleteEuropeDiagnose,
    editEuropeDiagnoseById,
    getEuropeDiagnoseSeeds,
} from './diagnoseEurope.controller'
const router = Router()

router
    .route('/')
    .post(authenticate, authorization('crud', 'editor'), addEuropeDiagnose)
router
    .route('/')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getEuropeDiagnoses
    )
router
    .route('/:id')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getEuropeDiagnoseById
    )
router
    .route('/:id')
    .put(authenticate, authorization('crud', 'editor'), editEuropeDiagnoseById)
router
    .route('/:id')
    .delete(authenticate, authorization('super-admin'), deleteEuropeDiagnose)

export function diagnoseEuropeRoutes(app: Express) {
    app.get('/api/v1/diagnoses/seeds', getEuropeDiagnoseSeeds)
    app.use('/api/v1/europeDiagnoses', router)
}
