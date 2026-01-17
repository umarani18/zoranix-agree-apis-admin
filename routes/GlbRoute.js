const express = require('express');
const GlbCtrl = require('../controllers/GlobalCtrl');
const router = express.Router();


router.get('/get-sub-categories', GlbCtrl.getPromptSubCats);


module.exports = router;