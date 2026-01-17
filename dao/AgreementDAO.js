const AgreementModel = require("../models/AgreementDetailsModel");
const ParticipantsModel = require("../models/AgreementParticipant");
const AgreementLogModel = require("../models/AgreementLogModel");
const AgreementFilesModel = require('../models/AgreementFilesModel');
const sequelize = require("../db");

class AgreementDAO {


  static async addAgreement(agreementData) {

    try {
      const dbsData = await AgreementModel.create(agreementData);
      return (dbsData) ? dbsData : null;
    } catch (err) {
      throw new Error("AgreementDAO::addAgreement:", err);
    }

  }


  static async getLogIdList(usr_id) {

    try {
      const logIds = await ParticipantsModel.findAll({ where: { usr_id } });
      return logIds.length ? logIds.map((log) => log.toJSON()) : [];
    } catch (err) {
      throw new Error("AgreementDAO::getLogIdList:", err);
    }

  }


  static async getAgreementCount(usr_id) {

    try {
      const dbsData = await AgreementModel.count({ where: { usr_id } });
      return (dbsData) ? dbsData : 0;
    } catch (err) {
      throw new Error("AgreementDAO::getAgreementCount:", err);
    }

  }


  static async getActiveAgreementCount(usr_id, status) {

    try {
      const dbsData = await AgreementModel.count({ where: { usr_id, status: status } });
      return (dbsData) ? dbsData : 0;
    } catch (err) {
      throw new Error("AgreementDAO::getActiveAgreementCount:", err);
    }

  }

  //a.agr_id, a.usr_id, a.agr_title, a.agr_summary, a.status, a.file_content, a.created_at, COUNT(p.usr_id) AS participant_count
  static async getAgreementList(logIds, limit = 100) {

    if (!Array.isArray(logIds) || logIds.length === 0) return [];

    const sql = `
    SELECT a.agr_id,a.usr_id,a.agr_title,a.agr_summary,a.file_content,a.status,a.created_at,
    COUNT(p.usr_id) AS participant_count
    FROM agreement_details a
    LEFT JOIN agreement_participants p ON a.agr_id = p.agr_id
    WHERE a.agr_id IN (:logIds) AND p.amd_id is NULL 
    GROUP BY a.agr_id
    ORDER BY a.created_at DESC
    LIMIT :limit`;

    try {
      return await sequelize.query(sql, { replacements: { logIds, limit: Number(limit) }, type: sequelize.QueryTypes.SELECT, });
    } catch (err) {
      console.log(err);
      throw new Error("AgreementDAO::getAgreementList:", err);
    }

  }


  static async lockAgreement(usrId, agrId, sts) {

    const sql = "UPDATE agreement_details SET status=:sts WHERE agr_id=:agrId";
    try {
      return await sequelize.query(sql, { replacements: { sts: sts, agrId: agrId }, type: sequelize.QueryTypes.UPDATE, });
    } catch (error) {
      throw new Error("AgreementDAO::lockAgreement:", err);
    }

  }



  static async getUserAgreementDetail(usrId, agrId) {

    try {
      const dbsData = await AgreementModel.findOne({
        where: { agr_id: agrId },
        include: [
          {
            model: ParticipantsModel,
            required: true,
            where: { usr_id: usrId } // Check if user is also a participant
          },
          {
            model: AgreementFilesModel, // <-- your additional model
            attributes: ['file_id', 'file_title'], // <-- only these fields
            required: false,
            where: { agr_id: agrId }  // optional: include even if no matching document
          }
        ],
        raw: false // Keep raw false to allow nested data
      });

      return dbsData ? dbsData : null;
    } catch (err) {
      console.error("AgreementDAO::getAgreementDetail:", err);
      throw new Error("AgreementDAO::getAgreementDetail failed.");
    }

  }


  static async getAgreementDetail(id) {

    try {
      const dbsData = await AgreementModel.findOne({ where: { agr_id: id }, raw: true });
      return (dbsData) ? dbsData : null;
    } catch (err) {
      throw new Error("AgreementDAO::getAgreementDetail:", err);
    }

  }



  static async deleteAgreementDetails(id) {

    const t = await sequelize.transaction();

    try {

      await AgreementLogModel.destroy({ where: { agr_id: id }, transaction: t, });
      await ParticipantsModel.destroy({ where: { agr_id: id }, transaction: t, });
      const result = await AgreementModel.destroy({ where: { agr_id: id }, transaction: t, });
      await t.commit();
      return result;

    } catch (err) {
      await t.rollback();
      throw new Error("AgreementDAO::deleteAgreementDetails:", err);
    }

  }



  static async updateAgreementDetails(id, updateData) {

    try {
      await AgreementModel.update(updateData, { where: { agr_id: id }, returning: true });
      return true;
    } catch (error) {
      throw new Error("AgreementDAO::updateAgreementDetails:", err);
    }

  }


  static async removeAgreementFile(usrId, agrId) {

    const sql = "UPDATE agreement_details SET file_content=null WHERE usr_id=:usrId AND agr_id=:agrId ";
    try {
      return await sequelize.query(sql, { replacements: { usrId: usrId, agrId: agrId }, type: sequelize.QueryTypes.UPDATE, });
    } catch (err) {
      throw new Error("AgreementDAO::lockAgreement:", err);
    }

  }


  static async createAgreement(dataObj) {

    try {
      const dbsData = await AgreementModel.create(dataObj);
      return (dbsData) ? dbsData : null;
    } catch (err) {
      throw new Error("AgreementDAO::createAgreement:", err);
    }

  }


}

module.exports = AgreementDAO;
