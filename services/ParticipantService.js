const ParticipantsDAO = require("../dao/ParticipantsDAO");

class ParticipantsService {

  // Generic method for handling database operations
  static async handleDBOperation(dbMethod, ...params) {
    try {
      return await dbMethod(...params);
    } catch (err) {
      throw new Error(`Database operation failed: ${err.message}`);
    }
  }

  // Add a participant
  static async addParticipant(data) {
    return this.handleDBOperation(ParticipantsDAO.createParticipant, data);
  }

  // Get participants by agreement ID and user ID
  static async getParticipants(agrId, usrId) {
    return this.handleDBOperation(ParticipantsDAO.getParticipantsByAgreementId, agrId, usrId);
  }

  // Check if a participant has signed
  static async getParticipantSignature(agrId, usrId) {
    try {
      const data = await ParticipantsDAO.getParticipantSignature(agrId, usrId);
      return data.tmp_d > 0 && data.usr_sign !== null;
    } catch (err) {
      throw new Error("Could not find participant's signature");
    }
  }

  // Remove a participant
  static async removeParticipant(agrId, usrId) {
    return this.handleDBOperation(ParticipantsDAO.deleteParticipant, agrId, usrId);
  }

  // Update participant signature
  static async updateSignature(agrId, usrId, usrSign) {
    return this.handleDBOperation(ParticipantsDAO.updateSignature, agrId, usrId, usrSign);
  }

  // Update participant signature for amendment
  static async updateSignatureAmd(agrId, usrId, amdId, usrSign) {
    return this.handleDBOperation(ParticipantsDAO.updateSignatureAmd, agrId, usrId, amdId, usrSign);
  }

  // Add multiple participants
  static async addParticipants(participantIds, agrSig, usrId, agrId, amdId = null, inqId = null) {
    if (!participantIds || participantIds.length === 0) return;

    const addParticipantPromises = participantIds.map(async (participantId) => {
      const data = {
        amd_id: amdId,
        agr_id: agrId,
        usr_id: participantId,
        inq_id: inqId,
        usr_sign: usrId === participantId ? agrSig : null,
        signed_at: usrId === participantId ? new Date() : "0000-00-00 00:00:00"
      };
      await this.addParticipant(data);
    });

    // Wait for all participant additions to complete
    await Promise.all(addParticipantPromises);
  }
}

module.exports = ParticipantsService;
