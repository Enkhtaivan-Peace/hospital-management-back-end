import { Router, Express } from 'express'
import authenticate, { authorization } from '../../common/auth/authenticate'

import {
    getPatients,
    getPatientById,
    addPatient,
    deletePatient,
    editPatientById,
    getPatientSeeds,
    getPatientsByMonth,
    getPatientsMonthByDay,
    getPatientsByMonthCategorizedByAge,
} from './patient.controller'
const router = Router()

router
    .route('/')
    .post(authenticate, authorization('crud', 'editor', 'writer'), addPatient)
router
    .route('/')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getPatients
    )
router
    .route('/byMonth')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getPatientsByMonth
    )
router
    .route('/byMonth/categorizedByAge')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getPatientsByMonthCategorizedByAge
    )
router
    .route('/byMonthByDay')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getPatientsMonthByDay
    )
router
    .route('/:id')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getPatientById
    )
router
    .route('/:id')
    .put(
        authenticate,
        authorization('crud', 'editor', 'writer'),
        editPatientById
    )
router
    .route('/:id')
    .delete(authenticate, authorization('crud', 'editor'), deletePatient)

export function patientRoutes(app: Express) {
    app.get('/api/v1/courses/seeds', getPatientSeeds)
    app.use('/api/v1/patients', router)
}
