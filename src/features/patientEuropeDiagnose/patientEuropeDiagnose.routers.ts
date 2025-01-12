import { Router, Express } from 'express'
import authenticate, { authorization } from '../../common/auth/authenticate'

import {
    addEuropeDiagnosePatient,
    getPatientEuropeDiagnoses,
    getPatientEuropeDiagnosesList,
    getEuropeDiagnosePatientsList,
    deleteEuropeDiagnosePatient,
} from './patientEuropeDiagnose.controllers'
const router = Router()

router
    .route('/')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getPatientEuropeDiagnoses
    )
router
    .route('/')
    .post(
        authenticate,
        authorization('crud', 'editor'),
        addEuropeDiagnosePatient
    )
router
    .route('/')
    .delete(
        authenticate,
        authorization('crud', 'editor'),
        deleteEuropeDiagnosePatient
    )

router
    .route('/patientDetail')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getPatientEuropeDiagnosesList
    )
router
    .route('/diagnoseDetail')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getEuropeDiagnosePatientsList
    )

export function patientEuropeDiagnoseRoutes(app: Express) {
    // app.get("/api/v1/courses/seeds", getDiagnoseSeeds);
    app.use('/api/v1/patientEuropeDiagnose', router)
}
