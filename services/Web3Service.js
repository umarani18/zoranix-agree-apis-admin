const Web3 = require('web3').default;
const web3 = new Web3();

class Web3Service {

  // Helper function to hash data
  static async hashData(data) {
    try {
      const inputData = typeof data === 'string' ? data : JSON.stringify(data);
      const hashedData = web3.utils.keccak256(inputData);
      return typeof hashedData === 'string' ? hashedData : null;
    } catch (err) {
      throw new Error("Could not hash data.");
    }
  }

  // Method to hash agreement data
  static hashAgreement(agreementData) {
    return Web3Service.hashData(agreementData);
  }

  // Method to hash agreement amendment data
  static hashAgreementAmendment(agreementData) {
    return Web3Service.hashData(agreementData);
  }

  // Method to hash agreement participants data
  static hashAgreementParticipants(agreementData) {
    return Web3Service.hashData(agreementData);
  }

}

module.exports = Web3Service;
