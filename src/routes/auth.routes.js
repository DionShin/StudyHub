const router = require('express').Router();
const authController = require('../controllers/auth.controller.js');
const {requireLogin} = require('../middlewares/auth.middleware.js');

router.post('/auth/signup', authController.signup);
router.post('/auth/login', authController.login);
router.post('/auth/logout', authController.logout);
router.get('/users/me', requireLogin, authController.getCurrentUser);

module.exports = router;