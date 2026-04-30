const router = require('express').Router();
const { list, getOne, create, remove, mine } = require('../controllers/propertyController');
const { protect, requireRole } = require('../middleware/auth');

router.get('/', list);
router.get('/mine/list', protect, requireRole('seller'), mine);
router.get('/:id', getOne);
router.post('/', protect, requireRole('seller'), create);
router.delete('/:id', protect, remove);

module.exports = router;
