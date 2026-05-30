const { Router } = require('express');
const { getStats, promoteUser } = require('../controllers/adminController');
const { authenticate, authorize } = require('../middleware/auth');

const router = Router();

router.use(authenticate, authorize('admin'));

router.get('/stats', getStats);
router.patch('/users/:id/promote', promoteUser);

module.exports = router;
