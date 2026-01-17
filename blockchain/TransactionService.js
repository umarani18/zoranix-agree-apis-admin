const { Web3 } = require('web3');
const { NOTARY_ABI } = require('./abis');
const { RPC_URL, NOTARY_CONTRACT_ADDRESS } = require('./config');
const { getWallet,createWallet } = require('./WalletService');
require('dotenv').config();

const getWeb3AndContract = () => {
  const web3 = new Web3(RPC_URL);
  const contract = new web3.eth.Contract(NOTARY_ABI, NOTARY_CONTRACT_ADDRESS);
  return { web3, contract };
};


const sendTx = async (web3, contractMethod, fromAddress, privateKey) => {
  const nonce = await web3.eth.getTransactionCount(fromAddress, 'latest');
  const gasPrice = await web3.eth.getGasPrice();
  const gasLimit = await contractMethod.estimateGas({ from: fromAddress });
  const data = contractMethod.encodeABI();

  const tx = {
    from: fromAddress,
    to: NOTARY_CONTRACT_ADDRESS,
    nonce,
    gas: gasLimit,
    gasPrice,
    data
  };

  const signedTx = await web3.eth.accounts.signTransaction(tx, '0x' + privateKey);
  console.log('Sending transaction hash:', signedTx.transactionHash);
  return web3.eth.sendSignedTransaction(signedTx.rawTransaction);
};

/**
 * Records a user signature on-chain (admin sends the tx).
 * @param {string} userId - The user whose signature is being recorded.
 * @param {string} docHash - The hash of the content.
 * @param {string} signature - The user's digital signature.
 */
const recordSignature = async (userId, docHash, signature) => {
  try {
    let { address: signerAddress } = await getWallet(userId);
    if (!signerAddress) {
      // If wallet doesn't exist, create a new one
      const wallet = await createWallet(userId);  // Create wallet and store it securely
      signerAddress = wallet.address;
    }

    const adminAddress = process.env.ADMIN_WALLET_ADDRESS;
    const adminPrivateKey = process.env.ADMIN_PRIVATE_KEY;
    if (!adminAddress || !adminPrivateKey) {
      throw new Error('Admin wallet credentials are missing in .env');
    }

    const { web3, contract } = getWeb3AndContract();
    const method = contract.methods.recordSignature(docHash, signerAddress, signature);
    return await sendTx(web3, method, adminAddress, adminPrivateKey);
  } catch (error) {
    console.error('Error in recordSignature:', error.message);
    throw error;
  }
};

/**
 * Fetches a recorded signature.
 * @param {string} docHash - The hash of the content.
 * @param {string} signerAddress - The address of the signer.
 * @returns {string} - The recorded signature.
 */
const getSignature = async (docHash, signerAddress) => {
  try {
    const { contract } = getWeb3AndContract();
    return await contract.methods.getSignature(docHash, signerAddress).call();
  } catch (error) {
    console.error('Error in getSignature:', error.message);
    throw error;
  }
};

module.exports = {
  recordSignature,
  getSignature
};
