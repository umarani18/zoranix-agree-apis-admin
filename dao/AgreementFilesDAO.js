const AgreementFilesModel = require('../models/AgreementFilesModel');

class AgreementFilesDAO {

    static async addAgreementFile(data) {

        const DEFAULT_STATUS = 'active'

        try {
            const result = await AgreementFilesModel.create({
                file_title: data.file_title,
                agr_id: data.agr_id,
                usr_id: data.usr_id,
                blob_cnt: data.blob_cnt,
                status: data.status ? data.status : DEFAULT_STATUS,
                seq: data.seq ? data.seq : null
            }, { raw: true });

            return result ? result : null;

        } catch (error) {
            throw new Error("AgreementFilesDAO::addAgreementFile:", error);
        }

    }

    
    static async removeAgreementFile(file_id) {
    
        try {
            return await AgreementFilesModel.destroy({ where: { file_id: file_id } })
        } catch (error) {
            throw new Error("AgreementFilesDAO::removeAgreementFile:", error);
        }

    }

    static async getAgreementFile(fileId) {

        try {
            return await AgreementFilesModel.findOne({ where: { file_id: fileId } });
        } catch (error) {
            throw new Error("AgreementFilesDAO::getAgreementFile:", error);
        }

    }

    static async getAgreementFilesList(agrId) {

        try {
            return await AgreementFilesModel.findAll({ where: { agr_id: agrId } });
        } catch (error) {
            throw new Error("AgreementFilesDAO::getAgreementFilesList:", error);
        }

    }


}

module.exports = AgreementFilesDAO;