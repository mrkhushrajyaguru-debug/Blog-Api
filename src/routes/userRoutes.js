/** userRoutes.js – /api/users/* */
const express = require('express');
const { getProfile } = require('../controllers/userController');

const router = express.Router();
router.get('/:username', getProfile);

module.exports = router;
