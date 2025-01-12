import { Router, Express } from 'express'
import authenticate, { authorization } from '../../common/auth/authenticate'

import {
    addDiagnosePatient,
    getDiagnosePatientsList,
    getPatientDiagnoses,
    getPatientDiagnosesList,
    deleteDiagnosePatient,
} from './patientDiagnose.controllers'
const router = Router()

router
    .route('/')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getPatientDiagnoses
    )
router
    .route('/')
    .post(authenticate, authorization('crud', 'editor'), addDiagnosePatient)
router
    .route('/')
    .delete(authenticate, authorization('crud', 'editor'), deleteDiagnosePatient)

router
    .route('/patientDetail')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getPatientDiagnosesList
    )
router
    .route('/diagnoseDetail')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getDiagnosePatientsList
    )

export function patientDiagnoseRoutes(app: Express) {
    // app.get("/api/v1/courses/seeds", getDiagnoseSeeds);
    app.use('/api/v1/patientDiagnose', router)
}
