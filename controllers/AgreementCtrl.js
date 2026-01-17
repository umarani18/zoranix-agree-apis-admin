const AmendmentDAO = require("../dao/AmendmentDAO");
const { agreementLog } = require("../services/AgreementLogService");
const AgreementService = require("../services/AgreementService");
const ParticipantsService = require("../services/ParticipantService");
const UserService = require("../services/UserService");
const UserDAO = require("../dao/UserDAO");
const AgreementFilesService = require("../services/AgreementFilesService");
const { encryptText, decryptText } = require("../services/GlobalService");

class AgreementController {



  static async guestCreateAgreement(req, res) {

    try {

      const { title, summary, descp, signature, file_content } = req.body;
      const participants = JSON.parse(req.body.participants);
      const encryptDesc = await encryptText(descp);
      const agrData = { agr_title: title, agr_summary: summary, agr_descp: encryptDesc, file_content };
      let participantIds = [];

      //console.log(agrData); console.log(participants);
      //return res.status(500).json({ statusCode: 500, message: "STOP" });

      if (!participants || participants.length === 0) {
        return res.status(400).json({ message: "Please add participants." });
      }

      participantIds = await AgreementService.registerParticipants(participants);

      const userData = participants.find(it => it.isAuthor === 1);
      if (!userData) { return res.status(401).json({ message: "Guest user details missing." }); }

      const authData = await UserService.signInUser(userData.email, userData.password);

      if (authData[0]?.usr_id > 0) {

        const newAgreement = await AgreementService.addAgreement(agrData, authData[0].usr_id);

        if (newAgreement) {
          await ParticipantsService.addParticipants(participantIds, signature, authData[0].usr_id, newAgreement.agr_id);

          // add file if present 
          let pdfFileName = req?.file?.originalname;
          if (req?.body?.originalname) {
            pdfFileName = req?.body?.originalname;
          }
          const fileBuffer = await req?.file?.buffer;
          if (fileBuffer) {
            const data = { file_title: pdfFileName, agr_id: newAgreement.agr_id, usr_id: authData[0].usr_id, blob_cnt: fileBuffer, status: req.body.status, seq: req.body.status }
            const fileResult = await AgreementFilesService.addAgreementFile(data);
          }
          authData.message = "Agreement created successfully";
          const tmp = await AgreementService.notifyParticipants(participants, newAgreement.agr_id);
          return res.status(200).json({ statusCode: 200, message: "Login successful", data: authData });
        }

      }

    } catch (err) {
      return res.status(500).json({ statusCode: 500, message: err.message, error: err });
    }

  }


  static async createAgreement(req, res) {

    try {

      const { title, summary, descp, signature, file_content, inq_id } = req.body;
      const encryptDesc = await encryptText(descp);
      const participants = JSON.parse(req.body.participants);

      const usr_id = req.headers.usr_id;

      if (!usr_id) {
        return res.status(401).json({ statusCode: 500, message: "Unauthorized: No valid user ID found." });
      }

      if (!title || !participants || participants.length === 0) {
        return res.status(400).json({ statusCode: 500, message: "Title and participants are required." });
      }

      const agrData = { agr_title: title, agr_summary: summary, agr_descp: encryptDesc, file_content: file_content.buffer };
      const participantIds = await AgreementService.registerParticipants(participants);

      const agr_id = await AgreementService.createAgreement(agrData, usr_id);

      if (agr_id > 0 && participantIds.length > 0) {
        await ParticipantsService.addParticipants(participantIds, signature, usr_id, agr_id, null, inq_id);
        const tmp = await AgreementService.notifyParticipants(participants, agr_id);
      }
      // add file if present 
      let pdfFileName = req?.file?.originalname;
      if (req?.body?.originalname) {
        pdfFileName = req?.body?.originalname;
      }
      const fileBuffer = await req?.file?.buffer;
      if (fileBuffer) {
        const data = { file_title: pdfFileName, agr_id: agr_id, usr_id: usr_id, blob_cnt: fileBuffer, status: req.body.status, seq: req.body.status }
        const fileResult = await AgreementFilesService.addAgreementFile(data);
      }
      res.status(201).json({ statusCode: 201, message: "Agreement created successfully" });

    } catch (err) {
      return res.status(500).json({ statusCode: 500, message: err.message, error: err });
    }


  }


  static async addAgreementAmendment(req, res) {

    try {

      const agrId = req.headers["agr_id"];
      const usrId = req.headers["usr_id"];
      const apiData = req.body;

      if (!usrId || !agrId || !apiData) {
        return res.status(400).json({ message: "User Id, Agreement Id and amendment data is required" });
      }

      const response = await AgreementService.addAmendment(usrId, agrId, apiData.descp);

      const participantRecords = await ParticipantsService.getParticipants(agrId);
      const userIds = participantRecords.map(it => it.usrId);
      const participantList = await UserDAO.getUserListByIds(userIds);

      if (participantList.length > 0) {
        for (const user of participantList) {
          await AgreementService.notifyParticipantsAmd(user.fname, user.email, agrId);
        };
      }

      const pIds = [usrId];
      await ParticipantsService.addParticipants(pIds, apiData.usr_sign, usrId, agrId, response.amd_id);

      return res.status(200).json({ statusCode: 200, message: "Data found", data: response });

    } catch (err) {

      return res.status(500).json({ statusCode: 500, message: err.message, error: err });

    }

  }


  static async getAllAgreements(req, res) {

    try {

      const userId = req.headers?.usr_id;
      const limit = req.headers?.limit;

      const response = await AgreementService.getAllAgreements(userId, limit);
      return res.status(200).json({ statusCode: 200, message: "Data found", data: response });

    } catch (err) {

      return res.status(500).json({ statusCode: 500, message: err.message, error: err });

    }

  }


  /*
  static async getAgreement(req, res) {

    try {

      const agrId = req.headers?.agr_id;
      const usrId = req.headers?.usr_id;
      const flag = req.headers?.flag;


      if (!agrId) return res.status(400).json({ message: "Agreement Id is required" });

      const response = await AgreementService.getAgreementDetails(agrId);
      const amdData = await AgreementService.getAllAmendments(agrId, usrId, flag);
      const usrSig = await ParticipantsService.getParticipantSignature(agrId, usrId);

      return res.status(200).json({ statusCode: 200, message: "Data found", data: response, amendments: amdData, agrSignature: usrSig });

    } catch (err) {

      return res.status(500).json({ statusCode: 500, message: err.message, error: err });

    }

  }
  */


  static async getUserAgreement(req, res) {

    try {

      const agrId = req.headers?.agr_id;
      const usrId = req.headers?.usr_id;
      const flag = req.headers?.flag;

      //console.log(usrId+' '+agrId+' '+flag);

      if (!agrId) return res.status(400).json({ message: "Agreement Id is required" });

      const response = await AgreementService.getUserAgreementDetails(usrId, agrId);
      //decrypt discrption , if no discrption send it as empty string
      if (response?.agr_descp?.encryptedData && response?.agr_descp?.iv?.data) {
        const decryptDesc = decryptText(response.agr_descp.encryptedData, response.agr_descp.iv.data);
        response.agr_descp = decryptDesc;
      } else {
        response.agr_descp = '';
      }
      if (response === null) {
        return res.status(500).json({ statusCode: 500, message: "Access to the agreemenet is denied", error: "Access to the agreemenet is denied" });
      }

      const amdData = await AgreementService.getAllAmendments(agrId, usrId, flag);
      const usrSig = await ParticipantsService.getParticipantSignature(agrId, usrId);

      return res.status(200).json({ statusCode: 200, message: "Data found", data: response, amendments: amdData, agrSignature: usrSig });

    } catch (err) {

      return res.status(500).json({ statusCode: 500, message: err.message, error: err });

    }

  }


  static async getAllAmendments(req, res) {

    try {

      const usrId = req.headers?.usr_id;
      const agrId = req.headers?.agr_id;

      if (!usrId || !agrId) return res.status(400).json({ message: "User & Agreement Id is required" });

      const response = await AgreementService.getAllAmendments(agrId, usrId);
      return res.status(200).json({ statusCode: 200, message: "Data found", data: response });

    } catch (err) {

      return res.status(500).json({ statusCode: 500, message: err.message, error: err });

    }

  }


  static async updateAgreement(req, res) {

    try {

      const id = req.headers["agr_id"];
      const updateData = req.body;
      const encryptDesc = await encryptText(updateData.agr_descp);
      updateData.agr_descp = encryptDesc;

      if (!id || !updateData) {
        return res.status(400).json({ message: "Agreement ID and update data are required" });
      }

      const response = await AgreementService.updateAgreement(id, updateData);
      return res.status(200).json({ statusCode: 200, message: "Data found", data: response });

    } catch (err) {

      return res.status(500).json({ statusCode: 500, message: err.message, error: err });

    }

  }


  static async removeAgreementFile(req, res) {

    try {

      const usrId = req.headers["usr_id"];
      const agrId = req.headers["agr_id"];

      if (!agrId) {
        return res.status(400).json({ message: "Agreement Id is required" });
      }

      const response = await AgreementService.removeAgreementFile(usrId, agrId);
      return res.status(200).json({ statusCode: 200, message: "Data found", data: response });

    } catch (err) {

      return res.status(500).json({ statusCode: 500, message: err.message, error: err });

    }

  }


  static async deleteAmendments(req, res) {

    try {

      const usrId = req.headers?.usr_id;
      const agrId = req.headers?.agr_id;
      const amdId = req.headers?.amd_id;

      if (!agrId || !usrId) {
        return res.status(400).json({ message: "User and Agreement Ids are required" });
      }

      const response = await AgreementService.deleteAmendment(usrId, agrId, amdId);
      return res.status(200).json({ statusCode: 200, message: "Amendment has been deleted", data: response });

    } catch (err) {

      return res.status(500).json({ statusCode: 500, message: err.message, error: err });

    }

  }




  static async updateAgreementAmendment(req, res) {

    try {

      const agr_id = req.headers["agr_id"];
      const usr_id = req.headers["usr_id"];
      const amd_id = req.headers["amd_id"];

      const { descp } = req.body;

      if (!usr_id || !agr_id || !descp) {
        return res.status(400).json({ message: "User Id, Agreement Id and amendment data is required" });
      }

      const response = await AgreementService.updateAmendment(usr_id, agr_id, amd_id, descp);
      return res.status(200).json({ statusCode: 200, message: "Amendment has been updated" });

    } catch (err) {
      return res.status(500).json({ statusCode: 500, message: err.message, error: err });

    }

  }




  static async deleteAgreement(req, res) {

    try {

      const agr_id = req.headers["agr_id"];
      const usr_id = req.headers["usr_id"];

      if (!agr_id) return res.status(400).json({ message: "Agreement ID is required" });

      const result = await AgreementService.deleteAgreement(agr_id, usr_id);
      res.status(200).json({ statusCode: 200, message: "Agreement and associated participants deleted successfully", data: result });

    } catch (err) {

      return res.status(500).json({ statusCode: 500, message: err.message, error: err });

    }

  }


  static async getAgreementFile(req, res) {

    try {

      const fileId = req.headers?.file_id;

      const result = await AgreementFilesService.getAgreementFileById(Number(fileId));
      // const agrResult = await AgreementFilesService.updateFileIdInAgreement(fileId, agrId, 'REMOVEFILE');
      res.setHeader('Content-Type', 'application/pdf');
      res.end(result.blob_cnt);
      // res.status(200).json({ statusCode: 200, message: "Files for current Agreement", data: result });
    } catch (err) {

      return res.status(500).json({ statusCode: 500, message: err.message, error: err });

    }



  }


  static async addFileInAgreement(req, res) {
    try {

      const agrId = req.headers?.agr_id;
      const userId = req.headers?.usr_id;
      let pdfFileName = req.file.originalname;
      if (req?.body?.originalname) {
        pdfFileName = req.body.originalname;
      }
      const fileBuffer = await req.file.buffer;
      const data = { file_title: pdfFileName, agr_id: agrId, usr_id: userId, blob_cnt: fileBuffer, status: req.body.status, seq: req.body.status }

      const fileResult = await AgreementFilesService.addAgreementFile(data);
      // const agrResult = await AgreementFilesService.updateFileIdInAgreement(fileResult.file_id, agrId, 'ADDFILE');
      res.status(200).json({ statusCode: 200, message: "File added successfully", data: fileResult });

    } catch (error) {
      return res.status(500).json({ statusCode: 500, message: err.message, error: err });
    }

  }

  static async removeFileFromAgreement(req, res) {

    try {

      const agrId = req.headers?.agr_id;
      const fileId = req.headers?.file_id;

      const fileResult = await AgreementFilesService.removeAgreementFile(fileId);
      // const agrResult = await AgreementFilesService.updateFileIdInAgreement(fileId, agrId, 'REMOVEFILE');
      res.status(200).json({ statusCode: 200, message: "File deleted successfully", data: fileResult });
    } catch (err) {

      return res.status(500).json({ statusCode: 500, message: err.message, error: err });

    }

  }


}

module.exports = AgreementController;
//const agrId = req.headers["agr_id"];