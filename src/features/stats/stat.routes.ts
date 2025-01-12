import { Router, Express } from 'express'
import authenticate, { authorization } from '../../common/auth/authenticate'
import {
    getPatientPerMonth,
    getPatientsLastWeek,
    getStats,
} from './stat.controller'
const router = Router()

router
    .route('/home')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getStats
    )

router
    .route('/patient/byMonth')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getPatientPerMonth
    )
router
    .route('/patient/lastWeek')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getPatientsLastWeek
    )

export function statsRoutes(app: Express) {
    app.use('/api/v1/stats', router)
}
