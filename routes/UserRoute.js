const express = require('express');
const router = express.Router();
const UserController = require("../controllers/UserCtrl");
const authMiddleware = require("../middleware/AuthMiddleware");

router.post('/signin', UserController.signinEP);
router.post('/signup', UserController.signupEP);
router.post("/password", authMiddleware, UserController.updatePasswordEP);
router.delete('/delete-account', authMiddleware, UserController.deleteAccountEP);
router.post('/validate-link', UserController.validateAuthUserEp);
router.post('/forgot-password', UserController.forgotPasswordEP);

router.get('/dashboard', authMiddleware, UserController.dashboardEP);
router.get('/is-email-registered', UserController.isEmailRegisteredEp);
router.post('/resend-verification-mail', authMiddleware, UserController.resendVerification)
router.get('/user-list', authMiddleware, UserController.getUserList);
router.get('/user-details', authMiddleware, UserController.getUserById);

module.exports = router;
