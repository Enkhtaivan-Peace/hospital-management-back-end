import { Router, Express } from 'express'
import authenticate, { authorization } from '../../common/auth/authenticate'
import {
    addAdmin,
    getAdmins,
    getAdminById,
    editAdminById,
    deleteAdmin,
    getAdminSeeds,
    adminLogin,
    logout,
    restoreDeletedAdmin,
    changeAdminPassword,
} from './admin.controller'
const router = Router()

router.route('/login').post(adminLogin)
router.route('/logout').get(logout)
router.route('/change-password').put(changeAdminPassword)

router.route('/').post(authenticate, authorization('super-admin'), addAdmin)
router
    .route('/')
    .get(authenticate, authorization('super-admin', 'observer'), getAdmins)
router
    .route('/:id')
    .get(authenticate, authorization('super-admin'), getAdminById)
router
    .route('/:id')
    .put(authenticate, authorization('super-admin'), editAdminById)
router
    .route('/:id')
    .delete(authenticate, authorization('super-admin'), deleteAdmin)
router
    .route('/:id/restore')
    .put(authenticate, authorization('super-admin'), restoreDeletedAdmin)

export function adminRoutes(app: Express) {
    app.get('/api/v1/admins/seeds', getAdminSeeds)
    app.use('/api/v1/admins', router)
}
