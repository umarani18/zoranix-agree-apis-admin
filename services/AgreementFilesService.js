const AgreementDAO = require('../dao/AgreementDAO');
const AgreementFilesDAO = require('../dao/AgreementFilesDAO');

class AgreementFilesService {
    
    static async addAgreementFile(data) {
        return this._safeExecute(
            () => AgreementFilesDAO.addAgreementFile(data),
            "Could not add file"
        );
    }

    static async removeAgreementFile(fileId) {
        return this._safeExecute(
            () => AgreementFilesDAO.removeAgreementFile(fileId),
            "Could not delete file"
        );
    }

    static async getAgreementFileById(fileId) {
        return this._safeExecute(
            () => AgreementFilesDAO.getAgreementFile(fileId),
            "Could not retrieve file"
        );
    }

    static async getAgreementFilesList(agreementId) {
        return this._safeExecute(
            () => AgreementFilesDAO.getAgreementFilesList(agreementId),
            "Could not retrieve file list"
        );
    }

    static async updateFileIdInAgreement(fileId, agreementId, action) {
        return this._safeExecute(async () => {
            const agreement = await AgreementDAO.getAgreementDetail(agreementId);
            const fileIds = agreement.file_content || [];

            if (action === 'ADDFILE') {
                fileIds.push(fileId);
            } else if (action === 'REMOVEFILE') {
                agreement.file_content = fileIds.filter(id => id !== Number(fileId));
            }

            const updatedData = { file_content: agreement.file_content };
            return await AgreementDAO.updateAgreementDetails(agreementId, updatedData);
        }, "Could not update agreement file references");
    }

    static async _safeExecute(callback, errorMessage) {
        try {
            return await callback();
        } catch (error) {
            throw new Error(errorMessage);
        }
    }
}

module.exports = AgreementFilesService;
