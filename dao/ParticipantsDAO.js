const { Op } = require("sequelize");
const participantRelation = require("../models/AgreementParticipant");


class ParticipantsDAO {


  static async createParticipant(data) {

    try {
      const dbsData = await participantRelation.create(data);
      return (dbsData) ? dbsData : null;
    } catch (err) {
      throw new Error("ParticipantsDAO::participantRelation:", err);
    }

  }


  static async getParticipantsByAgreementId(agrId, usrId) {

    try {
      const chkData = await participantRelation.findAll({ where: { agr_id: agrId, usr_id: usrId }, raw: true });
      if (chkData.length <= 0) { return null; }
    } catch (err) {
      throw new Error("ParticipantsDAO::getParticipantsByAgreementId:", err);
    }

    try {

      const dbsData = await participantRelation.findAll({ where: { agr_id: agrId, amd_id: null }, raw: true });
      return (dbsData) ? dbsData : null;

    } catch (err) {
      throw new Error("ParticipantsDAO::getParticipantsByAgreementId:", err);
    }

  }


  static async getSignedAmendment(agrId, amdId) {

    try {
      const dbsData = await participantRelation.findAll({ where: { agr_id: agrId, amd_id: amdId, usr_sign: { [Op.not]: null } }, raw: true });
      return (dbsData) ? dbsData : null;
    } catch (err) {
      throw new Error("ParticipantsDAO::getParticipantsByAgreementId:", err);
    }

  }


  static async getParticipantSignature(agrId, usrId) {

    try {
      const dbsData = await participantRelation.findAll({ where: { agr_id: agrId, usr_id: usrId, amd_id: null }, raw: true });
      return (dbsData) ? dbsData : null;
    } catch (err) {
      throw new Error("ParticipantsDAO::getParticipantsByAgreementId:", err);
    }

  }


  static async deleteParticipant(agrId, usrId) {

    try {
      const participant = await participantRelation.findOne({ where: { agr_id: agrId, usr_id: usrId } });
      if (participant.usr_sign) {
        return false;
      }
      const tmp = await participantRelation.destroy({ where: { agr_id: agrId, usr_id: usrId, usr_sign: null } });
      if (tmp) { return true; } else { return false; }

    } catch (err) {
      throw new Error("ParticipantsDAO::deleteParticipant:", err);
    }

  }


  static async updateSignature(agrId, usrId, usr_sign) {

    try {
      const signed_at = new Date();
      await participantRelation.update({ usr_sign, signed_at }, { where: { agr_id: agrId, usr_id: usrId } });
      return true;
    } catch (err) {
      throw new Error("ParticipantsDAO::updateSignature:", err);
    }

  }


  static async updateSignatureAmd(agrId, usrId, amdId, usrSign) {

    try {

      const signed_at = new Date();
      const dbs = { agr_id: agrId, usr_id: usrId, amd_id: amdId, usr_sign: usrSign, created_at: signed_at, signed_at: signed_at };
      await participantRelation.create(dbs);
      return true;

    } catch (err) {
      throw new Error("ParticipantsDAO::updateSignatureAmd:", err);
    }

  }


}

module.exports = ParticipantsDAO;
