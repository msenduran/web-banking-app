const router = require('express').Router();
const { getAccounts, createAccount, updateAccount } = require('../controllers/accountController');
const auth = require('../middleware/auth');

router.use(auth);

router.get('/', getAccounts);
router.post('/', createAccount);
router.put('/:id', updateAccount);

module.exports = router;
