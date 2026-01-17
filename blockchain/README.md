### **Design Document for Smart Contract and Integration**


### **1. System Overview**

The **Transaction Service** interacts with an Ethereum-based smart contract deployed on the blockchain to record signatures for documents or agreements. The key functionality of the system includes:

* **Wallet Management**: Ensures that each user has an Ethereum wallet. If a wallet is not found, it is created.
* **Signature Recording**: The service records user signatures in a smart contract for a document or agreement.
* **Smart Contract Interaction**: The service interacts with a deployed smart contract to record signatures in a decentralized manner.

---

### **2. Components Overview**

* **Web3**: A library that allows interaction with the Ethereum blockchain.
* **Smart Contract**: A Solidity-based contract that manages the recording of signatures on documents.
* **Wallet Service**: Manages the generation, retrieval, and storage of user wallets.
* **Transaction Service**: The core service that interacts with the smart contract to record signatures and provides methods for signature retrieval.
* **Admin Wallet**: A single privileged wallet (admin) responsible for submitting transactions (signature records) on behalf of users.

---

### **3. Flow Diagram**

```plaintext
+----------------------+      +------------------+      +---------------------------+
| User Requests to Sign|----->| Transaction Service|----->| Ethereum Smart Contract   |
| Document or Agreement|      | (Records Signature) |      | (Records Signature on the  |
+----------------------+      +------------------+      | Blockchain)               |
         |                             |                          |
         |                             |                          |
         V                             V                          V
+------------------+       +-------------------+      +-----------------------------+
| Wallet Generation|       | Send Transaction   |      | Confirm Signature Recorded  |
| (if wallet not   |<----->| (via Admin Wallet) |<----->| on Blockchain               |
| Found)           |       +-------------------+      +-----------------------------+
+------------------+
```

---

### **4. Functional Requirements**

#### **4.1 Wallet Management**

* **getWallet**: Retrieves a wallet associated with the given `userId`. If no wallet is found, the service will generate a new one and store it securely.

  * Input: `userId`
  * Output: Wallet Address and Private Key (or a newly created wallet if not found)

* **createWallet**: Creates a new wallet for the user and stores it in a secure database.

  * Input: `userId`
  * Output: Ethereum Address and Private Key of the new wallet

#### **4.2 Signature Recording**

* **recordSignature**: Records a user's digital signature on the Ethereum blockchain for a given document hash (`docHash`).

  * Input: `userId`, `docHash`, `signature`
  * Process:

    * Retrieves the user’s wallet.
    * Retrieves the admin wallet from environment variables.
    * Calls the smart contract to record the signature.
  * Output: Transaction hash or error message

* **getSignature**: Retrieves the signature data (signer and signature) stored on the blockchain for a given document hash (`docHash`).

  * Input: `docHash`, `signerAddress`
  * Output: Signer Address and Signature data from the contract

---

### **5. Smart Contract Overview**

#### **Smart Contract Functions**

The smart contract is deployed on the Ethereum blockchain and contains the following functions:

* **recordSignature**:

  * **Description**: This function records the signature of a user for a particular document.
  * **Parameters**:

    * `docHash`: The hash of the document (agreement or amendment).
    * `signerAddress`: The Ethereum address of the user who is signing.
    * `signature`: The digital signature associated with the user.
  * **Access Control**: This function can only be called by the admin wallet.

* **getSignature**:

  * **Description**: This function allows retrieving a specific user's signature for a particular document hash.
  * **Parameters**:

    * `docHash`: The hash of the document.
    * `signerAddress`: The address of the user whose signature is being queried.
  * **Returns**:

    * `signerAddress`: The Ethereum address of the signer.
    * `signature`: The signature data stored for that user and document.

---

### **6. Architecture**

#### **Backend Components**

* **TransactionService**:

  * The core service responsible for interacting with the smart contract and handling the business logic for recording and querying signatures.
  * Integrates with the **WalletService** for user wallet management and the **Web3** library to interact with the Ethereum blockchain.

* **WalletService**:

  * Manages the creation and retrieval of user wallets. If a wallet is missing for a user, a new wallet is generated.
  * Uses a secure database or key vault for wallet storage.

* **Smart Contract**:

  * Deployed on the Ethereum blockchain, this contract manages the recording and retrieval of signatures.
  * The contract can only be interacted with by the **admin wallet** for security reasons.

---

### **7. Security Considerations**

* **Admin Privileges**: Only the admin wallet (set via `.env` variables) can submit transactions to the blockchain to record signatures.
* **Private Key Management**: Private keys should never be stored in plaintext in source code or databases. The admin private key is loaded securely from environment variables.
* **User Wallet Management**: User wallets are generated dynamically if not found, and the private key should never be exposed. The wallets are stored securely in a database.

---

### **8. Error Handling**

* **Missing Wallet**: If a user’s wallet is not found, a new wallet is generated automatically.
* **Missing Admin Wallet Credentials**: If the admin wallet credentials are not available in the environment variables, an error is thrown.
* **Transaction Failures**: In case of a transaction failure (e.g., network issues, gas limit problems), the service should catch the error and provide meaningful feedback.

---

### **9. Environment Variables**

* **ADMIN\_WALLET\_ADDRESS**: The Ethereum address of the admin wallet responsible for submitting transactions.
* **ADMIN\_PRIVATE\_KEY**: The private key of the admin wallet.
* **RPC\_URL**: The URL to connect to the Ethereum node (e.g., Infura or local Ethereum node).
* **NOTARY\_CONTRACT\_ADDRESS**: The address of the deployed smart contract on Ethereum.

---

### **10. Future Improvements**

* **Batch Signing**: Support for recording multiple signatures in a single transaction to reduce gas costs.
* **Signature Validation**: Add functionality to validate signatures off-chain before sending to the smart contract.
* **Audit Logs**: Store and retrieve audit logs of all transactions and interactions for transparency and traceability.
