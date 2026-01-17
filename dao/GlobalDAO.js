const AgrCatSubMdl = require("../models/AgreementCatSubModel");
const { Participant,User } = require('../models');
const sequelize = require("../db");

class GlobalDAO {



    static async getSubCats() {

      try {
        const dbsData = await AgrCatSubMdl.findAll({ order: [['sub_seq', 'ASC']], raw: true });
        return (dbsData) ? dbsData : null;
      } catch (err) {
        console.log(err);
        throw new Error("GlobalDAO::getAllAmendments:", err);
      }

    }



}

module.exports = GlobalDAO;
