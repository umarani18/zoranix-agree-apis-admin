const AgreementAmendment = require("../models/AmendmentModel");
const { Participant,User } = require('../models');
const sequelize = require("../db");

class AmendmentDAO {
  

    static async AddAmendment(data) {
    
      try {
        const dbsData = await AgreementAmendment.create(data);
        return (dbsData) ? dbsData : null;
      } catch (err) {
        throw new Error("AmendmentDAO::AddAmendment:", err);
      }
        
    }

    static async updateAmendment(usr_id, agr_id, amd_id, amd_descp) {

      try {
        await AgreementAmendment.update( { amd_descp }, { where: { amd_id, agr_id, usr_id } } );
        return true;
      } catch (err) {
        throw new Error("AmendmentDAO::updateAmendment:", err);
      }
        
    }


    static async deleteAmendment(usr_id, agr_id, amd_id) {

      try {
        await AgreementAmendment.destroy({ where: { amd_id, agr_id, usr_id } });
        return true;
      } catch (err) {
        throw new Error("ParticipantsDAO::deleteAmendment:", err);
      }
      
    }


    static async getAllAmendments(agr_id) {

      try {
        const dbsData = await AgreementAmendment.findAll({ where: { agr_id }, order: [['amd_id', 'DESC']], raw: true });
        return (dbsData) ? dbsData : null;
      } catch (err) {
        throw new Error("AmendmentDAO::getAllAmendments:", err);
      }
  
    }


    static async getAllAmendmentsWithSign(agrId,usrId,flag="only-user") {

      try {
      
        const dbsData = await AgreementAmendment.findAll({
          where: { agr_id: agrId },
          include: [
            {
              model: Participant,
              required: false,
              where: flag === "all" ? undefined : { usr_id: usrId },
              include: [
                {
                  model: User,
                  attributes: ['fname', 'lname'] // only select specific fields from User
                }
              ]
            }
          ]
        });

        return (dbsData) ? dbsData : null;

      } catch (err) {
        throw new Error("AmendmentDAO::getAllAmendmentsWithSign:", err);
      }
  
    }



/*

  static async getParticipantsByAgreementId(agr_id) {

    try {
      const dbsData = await participantRelation.findAll({ where: { agr_id }, raw: true });
      return (dbsData) ? dbsData : null;
    } catch (err) {
      throw new Error("ParticipantsDAO::getParticipantsByAgreementId:", err);
    }
    
  }


  static async deleteParticipant(agr_id, usr_id) {

    try {
      await participantRelation.destroy({ where: { agr_id, usr_id } });
      return true;
    } catch (err) {
      throw new Error("ParticipantsDAO::deleteParticipant:", err);
    }
    
  }


  static async updateSignature(agr_id, usr_id, usr_sign) {

    try {
      const signed_at = new Date();
      console.log(signed_at.toString());

      await participantRelation.update( { usr_sign,signed_at }, { where: { agr_id, usr_id } } );
      return true;
    } catch (err) {
      throw new Error("ParticipantsDAO::updateSignature:", err);
    }
    
  }
*/

}

module.exports = AmendmentDAO;
