const router = require('express').Router();
const authController = require('../controllers/auth.controller.js');

router.post('/auth/signup', authController.signup);
// router.post('/auth/login', authController.login);
// router.post('/auth/logout', authController.logout);
// router.get('/users/me', authController.getCurrentUser);

module.exports = router;