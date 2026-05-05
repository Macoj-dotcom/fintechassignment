const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const ctrl = require('../controllers/bankControllers');

// Onboarding & Account
router.post('/onboard-verify', ctrl.verifyAndOnboard);
router.post('/create-account', auth, ctrl.createAccount);

// Operations
router.get('/balance', auth, ctrl.getBalance);
router.post('/transfer', auth, ctrl.transferFunds);
router.get('/history', auth, ctrl.getTransactionHistory); // Strict Isolation enforced here

module.exports = router;