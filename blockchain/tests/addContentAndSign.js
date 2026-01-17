const { recordSignature, getSignature } = require("../TransactionService");
const Web3 = require("web3");

(async () => {
  const userId = "user123"; // Replace with actual test user ID from getWallet
  const content = "Test Agreement #" + Math.floor(Math.random() * 1000); // Ensure uniqueness
  const contentHash = Web3.utils.keccak256(content);

  const signature = "My Signature"; // Replace with a proper EIP-191 signature if validating

  try {
    const txReceipt = await recordSignature(userId, contentHash, signature);
    console.log("Transaction receipt:", txReceipt);
  } catch (err) {
    console.error("Test failed:", err.message);
  }
})();
