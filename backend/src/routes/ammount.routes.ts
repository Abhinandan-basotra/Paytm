import express from 'express';
import { isAuthenticated } from '../middleware/isAuthenticated';
import { addAmount, getAmount, transferMoney } from '../controllers/amount.controller';

const router = express.Router();

router.route('/getAmount').get(isAuthenticated, getAmount);
router.route('/transfer').post(isAuthenticated, transferMoney);
router.route('/addMoney').post(isAuthenticated, addAmount);

export default router;