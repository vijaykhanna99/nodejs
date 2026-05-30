const { Router } = require('express');
const { healthCheck, readiness } = require('../controllers/healthController');

const router = Router();

router.get('/health', healthCheck);
router.get('/ready', readiness);

module.exports = router;
