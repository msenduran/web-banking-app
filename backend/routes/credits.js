const router = require('express').Router();
const { getCredits, createCredit, updateCredit, deleteCredit } = require('../controllers/creditController');
const auth = require('../middleware/auth');

router.use(auth);

router.get('/', getCredits);
router.post('/', createCredit);
router.put('/:id', updateCredit);
router.delete('/:id', deleteCredit);

module.exports = router;
