const router = require('express').Router();
const { getTransactions, deposit, withdraw, transfer } = require('../controllers/transactionController');
const auth = require('../middleware/auth');

router.use(auth);

router.get('/', getTransactions);
router.post('/deposit', deposit);
router.post('/withdraw', withdraw);
router.post('/transfer', transfer);

module.exports = router;
