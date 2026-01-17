const express = require('express');
const router = express.Router();
const { generalEmail } = require("../services/MailService");
const apiService = require('../services/ApiService');


router.post('/ai-response', async (req, res, next) => {

    let clientIP = "";
    try{
        clientIP = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    }catch(err){

    }    

    try{
        await generalEmail("New Search", "zoranixinc@gmail.com", req.body.question, clientIP);
    }catch(err){

    }

    try {
        const answer = await apiService.getAIAnswer("deepseek", req.body.question);
        res.json({ answer: answer });
    } catch (err) {
        return res.status(500).send({ message: 'Failed to get answer.' });
    }

});

module.exports = router;
