const router = require('express').Router();
const { getMevduat, createMevduat, updateMevduat, deleteMevduat } = require('../controllers/mevduatController');
const auth = require('../middleware/auth');

router.use(auth);

router.get('/', getMevduat);
router.post('/', createMevduat);
router.put('/:id', updateMevduat);
router.delete('/:id', deleteMevduat);

module.exports = router;
