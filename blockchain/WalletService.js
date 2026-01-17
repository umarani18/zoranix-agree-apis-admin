const {Web3} = require('web3');
const Wallet = require('../models/Wallet');
const { RPC_URL, NOTARY_CONTRACT_ADDRESS } = require('./config');


/**
 * Creates a new EVM compatible wallet.
 * @returns {Promise<{address: string, privateKey: string}>} - The generated wallet address and private key.
 * @throws {Error} - If wallet creation fails.
 */

const createWallet = async (userId) => {
  try {
    const web3 = new Web3(RPC_URL);
    const account = web3.eth.accounts.create();
    const wallet = await Wallet.create({
      address: account.address,
      private_key: account.privateKey,
      user_id: userId
    });
    return { address: wallet.address, privateKey: wallet.private_key };
  } catch (error) {
    console.error('Error in createWallet:', error.message);
    throw error;
  }
}
/**
 * Retrieves the balance of a given address.
 * @param {string} address - The address to check the balance for.
 * @returns {Promise<string>} - The balance in Ether.
 */
const getBalance = async (address) => {
  try {
    const web3 = new Web3(RPC_URL);
    const balance = await web3.eth.getBalance(address);
    return web3.utils.fromWei(balance, 'ether');
  } catch (error) {
    console.error('Error in getBalance:', error.message);
    throw error;
  }
}

/**
 * Retrieves the wallet for a given user ID.
 * @param {number} userId - The user ID to check the wallet for.
 * @returns {Promise<string>} - The wallet address.
 */
const getWallet = async (userId) => {
  try {
    const wallet = await Wallet.findOne({ where: { user_id: userId } });
    return wallet || {
      address: null,
      private_key: null
    };
  } catch (error) {
    console.error('Error in getWallet:', error.message);
    throw error;
  }
}

module.exports = {
  createWallet,
  getBalance,
  getWallet
};