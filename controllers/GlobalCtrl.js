const multer = require('multer');
const fs = require('fs');
const libre = require('libreoffice-convert');
require('dotenv').config();
const GlbServ = require("../services/GlobalServ");


class GlobalController {




    static async getPromptSubCats(req, res) {

        try {

            const userId = req.headers?.usr_id; 
            const limit = req.headers?.limit;

            console.log('Hi there...');

            const response = await GlbServ.getAllSubCats();
            return res.status(200).json({ statusCode: 200, message: "Data found", data: response });
      
        } catch (err) {
            console.log(err);
            return res.status(500).json({ statusCode: 500, message: err.message, error: err });
      
        }

    }

 


}


module.exports = GlobalController;
