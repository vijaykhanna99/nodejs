const { Router } = require('express');
const { body } = require('express-validator');
const { getAll, getOne, update, remove } = require('../controllers/userController');
const { authenticate, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { defaultLimiter } = require('../middleware/rateLimit');

const router = Router();

router.use(authenticate, defaultLimiter);

router.get('/', authorize('admin'), getAll);
router.get('/:id', getOne);

router.patch(
  '/:id',
  [
    body('name').optional().trim().notEmpty(),
    body('email').optional().isEmail().normalizeEmail(),
    body('password').optional().isLength({ min: 8 }),
  ],
  validate,
  update
);

router.delete('/:id', remove);

module.exports = router;
