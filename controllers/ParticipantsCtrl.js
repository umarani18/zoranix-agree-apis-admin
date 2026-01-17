const Web3Service = require("../services/Web3Service");
const ParticipantsService = require("../services/ParticipantService");
const { addParticipantEmail } = require("../services/MailService");
const UserService = require("../services/UserService");
const AgreementService = require("../services/AgreementService");
const UserDAO = require("../dao/UserDAO");
const { recordSignature } = require("../blockchain/TransactionService");

class ParticipantsController {


  static async getParticipantsEP(req, res) {

    try {

      const agrId = req.headers["agr_id"];
      const usrId = req.headers["usr_id"];
      //console.log("U:",usrId);

      const participantRecords = await ParticipantsService.getParticipants(agrId,usrId);
      
      if(participantRecords!=null){
        const userIds = participantRecords.map(it => it.usr_id);
        const participantList = await UserDAO.getUserListByIds(userIds);
        return res.status(200).json({ statusCode: 200, message: "Data found", data: { participantList, formatedIds: participantRecords }});
      }else{
        return res.status(500).json({ statusCode: 500, message: "Access denied", error: "Access denied" });  
      }
      

    } catch (err) {
      return res.status(500).json({ statusCode: 500, message: err.message, error: err });
    }

  }



  static async addParticipantsEP(req, res) {

    try {

      const agrId = req.headers["agr_id"];
      const participant = req.body.participant;
      const newUser = await AgreementService.participantRegistrationEP([participant], agrId);
      
      const apiData = await ParticipantsService.addParticipant({
        agr_id: agrId,
        usr_id: newUser[0],
        usr_sign: participant.usr_sign
      });

      const agreementData = await AgreementService.getAgreementDetails(agrId);
      await addParticipantEmail(participant.firstName, "AgreeUpon Agreement", participant.email, agreementData.agr_title, agrId);

      return res.status(201).json({ statusCode: 201, message: "Participant added successfully.", data: apiData });

    } catch (err) {
      return res.status(500).json({ statusCode: 500, message: err.message, error: err });
    }

  }



  static async updateParticipantsEP(req, res) {

    try {

      const agrId = req.headers["agr_id"];
      const usrId = req.headers["usr_id"];
      const participant = req.body.participant;

      const newUser = await AgreementService.participantRegistrationEP([participant], agrId);
      const apiData = await ParticipantsService.addParticipant({
        agr_id: agrId,
        usr_id: newUser[0],
        usr_sign: participant.usr_sign
      });

      const agreementData = await AgreementService.getAgreementDetails(agrId);
      await addParticipantEmail(participant.firstName, "AgreeUpon Agreement", participant.email, agreementData.agr_title, agrId);

      return res.status(200).json({ statusCode: 200, message: "Participant updated successfully", data: apiData });

    } catch (err) {
      return res.status(500).json({ statusCode: 500, message: err.message, error: err });
    }

  }



  static async deleteParticipantEP(req, res) {

    try {

      const agrId = req.headers["agr_id"];
      const usrId = req.headers["usr_id"];
      const result = await ParticipantsService.removeParticipant(agrId, usrId);
      if(result){
        return res.status(200).json({ statusCode: 200, message: "Participant deleted successfully" });
      }else{
        return res.status(500).json({ statusCode: 500, message: "Participant can not be deleted" });
      }
      
    } catch (err) {
      return res.status(500).json({ statusCode: 500, message: err.message, error: err });
    }

  }



  static async signParticipantEP(req, res) {

    try {

      const { usr_id, agr_id, usr_sign } = req.body;

      //console.log("sign:",usr_id+' '+agr_id+' '+usr_sign);

      const agrHash = await Web3Service.hashAgreement(await AgreementService.getAgreementDetails(agr_id));
      //console.log("AGR:",agrHash);

      const agrAmend = await Web3Service.hashAgreementAmendment(await AgreementService.getAllAmendments(agr_id, usr_id, "all"));
      //console.log("AMD:",agrAmend);

      const agrPart = await Web3Service.hashAgreementParticipants(await ParticipantsService.getParticipants(agr_id,usr_id));
      //console.log("PRT:",agrPart);

      //const txReceipt = await recordSignature(usr_id, agrHash, usr_sign);
      //console.log("TX:",txReceipt);
      
      await ParticipantsService.updateSignature(agr_id, usr_id, usr_sign);
      await AgreementService.lockAgreement(usr_id, agr_id);
      return res.status(200).json({ statusCode: 200, message: "Signature saved successfully" });

    } catch (err) {
      return res.status(500).json({ statusCode: 500, message: err.message, error: err });
    }    

  }


  static async signAmendmentEP(req, res) {

    try {

      const { usr_id, agr_id, amd_id, usr_sign } = req.body;

      const agrHash = await Web3Service.hashAgreement(await AgreementService.getAgreementDetails(agr_id));
      //console.log("AGR:",agrHash);

      const agrAmend = await Web3Service.hashAgreementAmendment(await AgreementService.getAllAmendments(agr_id, usr_id, "all"));
      //console.log("AMD:",agrAmend);

      const agrPart = await Web3Service.hashAgreementParticipants(await ParticipantsService.getParticipants(agr_id,usr_id));
      //console.log("PRT:",agrPart);
      
      //const txReceipt = await recordSignature(usr_id, agrAmend, usr_sign);
      //console.log("TX:",txReceipt);

      await ParticipantsService.updateSignatureAmd(agr_id, usr_id, amd_id, usr_sign);
      await AgreementService.lockAgreement(usr_id, agr_id);
      return res.status(200).json({ statusCode: 200, message: "Participant signed successfully" });

    } catch (err) {
      return res.status(500).json({ statusCode: 500, message: err.message, error: err });
    }    

  }



}


module.exports = ParticipantsController;
