const express = require('express');
const router = express.Router();
const AdminUsrCtrl = require("../controllers/AdminUserCtrl");
const authMiddleware = require("../middleware/AuthMiddleware");

router.post('/signin', AdminUsrCtrl.signinEP);
router.post('/signup', AdminUsrCtrl.signupEP);
router.post("/password", authMiddleware, AdminUsrCtrl.updatePasswordEP);
router.delete('/delete-account', authMiddleware, AdminUsrCtrl.deleteAccountEP);
router.post('/validate-link', AdminUsrCtrl.validateAuthUserEp);
router.post('/forgot-password', AdminUsrCtrl.forgotPasswordEP);

router.get('/dashboard', authMiddleware, AdminUsrCtrl.dashboardEP);
router.get('/is-email-registered', AdminUsrCtrl.isEmailRegisteredEp);
router.post('/resend-verification-mail', authMiddleware, AdminUsrCtrl.resendVerification)


module.exports = router;
