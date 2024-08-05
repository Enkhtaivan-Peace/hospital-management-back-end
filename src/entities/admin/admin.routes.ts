import { Router, Express } from 'express'
import authenticate, { authorization } from '../../common/auth/authenticate'
import { addAdmin, getAdmins,getAdminById,editAdminById,deleteAdmin, getAdminSeeds, adminLogin,logout, restoreDeletedAdmin } from './admin.controller'
const router = Router()

router.route('/login').post(adminLogin)
router.route('/logout').get(logout)
router.route('/').post(authenticate, addAdmin)
router.route('/').get(authenticate, authorization('observer'), getAdmins)
router.route('/:id').get(authenticate, getAdminById)
router.route('/:id').put(authenticate,editAdminById)
router.route('/:id').delete(authenticate,deleteAdmin)
router.route('/:id/restore').put(authenticate, restoreDeletedAdmin)


export function adminRoutes(app: Express){
    app.get('/api/v1/admins/seeds', getAdminSeeds)
    app.use('/api/v1/admins', router)
}