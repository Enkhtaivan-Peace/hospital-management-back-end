import { Router, Express } from 'express'
import authenticate, { authorization } from '../../common/auth/authenticate'

import {
    getServices,
    getServiceById,
    addService,
    deleteService,
    editServiceById,
    getServicesByMonth,
    getServicesMonthByDay,
    getServicesByMonthCategorizedByAge,
} from './hospitalService.controller'
const router = Router()

router
    .route('/')
    .post(authenticate, authorization('crud', 'editor', 'writer'), addService)
router
    .route('/')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getServices
    )
router
    .route('/byMonth')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getServicesByMonth
    )
router
    .route('/byMonth/categorizedByAge')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getServicesByMonthCategorizedByAge
    )
router
    .route('/byMonthByDay')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getServicesMonthByDay
    )
router
    .route('/:id')
    .get(
        authenticate,
        authorization('crud', 'editor', 'writer', 'observer'),
        getServiceById
    )
router
    .route('/:id')
    .put(authenticate, authorization('crud', 'editor'), editServiceById)
router
    .route('/:id')
    .delete(authenticate, authorization('crud', 'editor'), deleteService)

export function serviceRoutes(app: Express) {
    app.use('/api/v1/services', router)
}
