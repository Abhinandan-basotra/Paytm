import express from 'express';
import { getAllusers, getUsers, login, signup, updateProfile } from '../controllers/user.controller';
import { isAuthenticated } from '../middleware/isAuthenticated';

const router = express.Router();

router.route('/login').post(login);
router.route('/signup').post(signup);
router.route('/update').post(isAuthenticated, updateProfile);
router.route('/getUsers').get(isAuthenticated, getUsers);
router.route('/getAllUsers').get(getAllusers);
export default router;