const router = require('express').Router();
const { getMonthlySummary, getUserBalances } = require('../controllers/reportController');
const auth = require('../middleware/auth');

router.use(auth);

router.get('/monthly-summary', getMonthlySummary);
router.get('/user-balances', getUserBalances);

module.exports = router;
