import { Router, Express } from 'express'
import { addUser, getUsers,getUserById,editUserById,deleteUser, getUserSeeds, loginUser, logoutUser, refresh } from './user.controller'
import authenticate, { authorization } from '../../common/auth/authenticate'
const router = Router()

router.route('/login').post(loginUser)
router.route('/logout').get(logoutUser)
router.route('/refreshToken').post(refresh)
router.route('/').post(authenticate, addUser)
router.route('/').get(authenticate, authorization('editor', 'observer'), getUsers)
router.route('/:id').get(authenticate, getUserById)
router.route('/:id').put(authenticate, editUserById)
router.route('/:id').delete(authenticate, deleteUser)

export function userRoutes(app: Express){
    app.get('/api/v1/users/seeds', getUserSeeds)
    app.use('/api/v1/users', router)
}