const AgreementDAO = require("../dao/AgreementDAO");
const AmendmentDAO = require("../dao/AmendmentDAO");
const { agreementLog } = require("./AgreementLogService");
const ParticipantsDAO = require("../dao/ParticipantsDAO");
const { sendEmail } = require("../services/MailService");
const { generateRandomNumber } = require("./GlobalService");
const { addParticipantEmail, activatePrtAndAgrEmail, addParticipantAmdEmail } = require("./MailService");
const userService = require("../services/UserService");
const prtService = require("../services/ParticipantService");
const path = require('path');
const fs = require('fs');
const bcrypt = require("bcrypt");
const UserDAO = require("../dao/UserDAO");

class AgreementService {

  static async createAgreement(agreementData, usr_id) {
    try {
      const newAgreement = await AgreementService.addAgreement(agreementData, usr_id);
      return newAgreement ? newAgreement.agr_id : 0;
    } catch (error) {
      throw new Error("Could not create agreement.");
    }
  }

  static async registerParticipants(participants) {
    const userIds = [];
    for (const participant of participants) {
      const existingUser = await UserDAO.findUserByEmail(participant.email);
      
      if (existingUser) {
        userIds.push(existingUser.usr_id);
      } else {
        const loginKey = Math.random().toString(36).substr(2, 16);
        participant.password = await generateRandomNumber(5);
        participant.status = "pending";
        participant.login_key = loginKey;

        try {
          const response = await userService.registerUser(participant);
          if (response?.usr_id) userIds.push(response.usr_id);
        } catch (err) {
          throw new Error("Could not add participants.");
        }
      }
    }
    return userIds;
  }

  static async addAgreement(agreementData, usr_id) {
    agreementData.usr_id = usr_id;
    agreementData.status = "active";
    return this._safeExecute(() => AgreementDAO.addAgreement(agreementData), "Could not add Agreement");
  }

  static async notifyParticipants(participants, agr_id) {
    const agrData = await AgreementDAO.getAgreementDetail(agr_id);
    if (!agrData) return;

    for (const participant of participants) {
      const userData = await UserDAO.findUserByEmail(participant.email);
      if (userData) {
        const emailData = userData.status === "pending"
          ? activatePrtAndAgrEmail(participant.firstName, `New Agreement (#${agr_id})`, participant.email, agrData.agr_title, agr_id, userData.login_key)
          : addParticipantEmail(participant.firstName, "Welcome to AgreeUpon", participant.email, agrData.agr_title, agr_id);
        await emailData;
      }
    }
  }

  static async notifyParticipantsAmd(name, email, agrId) {
    const agrData = await AgreementDAO.getAgreementDetail(agrId);
    if (agrData) {
      await addParticipantAmdEmail(name, `New Amendment for (#${agrId})`, email, agrData.agr_title, agrId);
    }
  }

  static async getAllAgreements(userId, limit) {
    try {
      const logIds = await AgreementDAO.getLogIdList(userId);
      return await AgreementDAO.getAgreementList(logIds.map(log => log.agr_id), limit);
    } catch (err) {
      throw new Error("Could not find Agreements");
    }
  }

  static async getAgreementCount(userId) {
    return this._safeExecute(() => AgreementDAO.getAgreementCount(userId), "Could not find Agreements");
  }

  static async getActiveAgreementCount(userId, status) {
    return this._safeExecute(() => AgreementDAO.getActiveAgreementCount(userId, status), "Could not find active Agreements");
  }

  static async getUserAgreementDetails(usrId, agrId) {
    return this._safeExecute(() => AgreementDAO.getUserAgreementDetail(usrId, agrId), "Could not find Agreement Details");
  }

  static async getAgreementDetails(id) {
    return this._safeExecute(() => AgreementDAO.getAgreementDetail(id), "Could not find Agreement Details");
  }

  static async getAllAmendments(agrId, usrId, flag = "only-user") {
    return this._safeExecute(() => AmendmentDAO.getAllAmendmentsWithSign(agrId, usrId, flag), "Could not find Amendments");
  }

  static async updateAgreement(id, updateData) {
    return this._safeExecute(() => AgreementDAO.updateAgreementDetails(id, updateData), "AgreementService::updateAgreement");
  }

  static async removeAgreementFile(usrId, agrId) {
    let fileName = "";
    try {
      const agreement = await AgreementDAO.getAgreementDetail(agrId);
      fileName = agreement.file_content;
    } catch (err) { }

    if (fileName && fileName.length > 3) {
      const filePath = path.join(process.cwd(), process.env.FILESTORAGEFOLDER, fileName);
      try {
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      } catch (err) { }
    }

    return this._safeExecute(() => AgreementDAO.removeAgreementFile(usrId, agrId), "AgreementService::removeAgreementFile");
  }

  static async addAmendment(usrId, agrId, descp) {
    return this._safeExecute(() => AmendmentDAO.AddAmendment({ agr_id: agrId, usr_id: usrId, amd_descp: descp }), "AgreementService::addAmendment");
  }

  static async updateAmendment(usrId, agrId, amdId, descp) {
    return this._safeExecute(() => AmendmentDAO.updateAmendment(usrId, agrId, amdId, descp), "AgreementService::updateAmendment");
  }

  static async deleteAmendment(usrId, agrId, amdId) {
    const isAmendmentLocked = await ParticipantsDAO.getSignedAmendment(agrId, amdId);
    if (isAmendmentLocked?.length > 0) {
      throw new Error("This Amendment is locked");
    }

    return this._safeExecute(() => AmendmentDAO.deleteAmendment(usrId, agrId, amdId), "Could not delete Amendment");
  }

  static async lockAgreement(usrId, agrId) {
    return this._safeExecute(() => AgreementDAO.lockAgreement(usrId, agrId, "locked"), "AgreementService::lockAgreement");
  }

  static async deleteAgreement(agr_id, usr_id) {
    const participants = await prtService.getParticipants(agr_id);
    if (participants) {
      for (const participant of participants) {
        await prtService.removeParticipant(participant.agr_id, participant.usr_id);
      }
    }

    return this._safeExecute(() => AgreementDAO.deleteAgreementDetails(agr_id), "Could not delete Agreement");
  }

  static async participantRegistrationEP(participants, agrId) {
    const userIds = [];
    for (const participant of participants) {
      participant.password = await generateRandomNumber(5);
      const response = await userService.registerUser(participant, "any");
      userIds.push(response.usr_id);
    }
    return userIds;
  }

  static async _safeExecute(callback, errorMessage) {
    try {
      return await callback();
    } catch (error) {
      throw new Error(errorMessage);
    }
  }

}

module.exports = AgreementService;
