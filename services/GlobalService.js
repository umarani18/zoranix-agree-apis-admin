const jwt = require('jsonwebtoken');
const crypto = require('crypto');

// Encryption key and IV setup
const iv = crypto.randomBytes(16);
const encryptionKey = Buffer.from(process.env.ENCRYPTIONKEY, 'base64');

// Helper function to generate random strings or numbers
const generateRandom = (length, characters) => {
    return crypto.randomBytes(length)
        .map(byte => characters.charAt(byte % characters.length))
        .join('');
};

// Generate a random alphanumeric string
const generateRandomString = async (limit = 20) => {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    return generateRandom(limit, characters);
};

// Generate a random number string
const generateRandomNumber = async (limit = 7) => {
    const characters = '0123456789';
    return generateRandom(limit, characters);
};

// Generate a JWT token
const generateToken = async (data) => {
    try {
        return jwt.sign({ email: data }, process.env.JWT_SECRET, { expiresIn: '1d' });
    } catch (err) {
        console.error('Token generation failed:', err);
        return null;
    }
};

// Verify a JWT token
const verifyToken = async (token) => {
    try {
        return jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
        throw new Error("Invalid or expired token");
    }
};

// Encrypt text with AES-256-CBC
const encryptText = async (text) => {
    const cipher = crypto.createCipheriv('aes-256-cbc', encryptionKey, iv);
    let encryptedData = cipher.update(text, 'utf8', 'hex');
    encryptedData += cipher.final('hex');
    return { encryptedData, iv };
};

// Decrypt encrypted text
const decryptText = (encryptedText, iv) => {
    const decipher = crypto.createDecipheriv('aes-256-cbc', encryptionKey, Buffer.from(iv, 'hex'));
    let decryptedData = decipher.update(encryptedText, 'hex', 'utf8');
    decryptedData += decipher.final('utf8');
    return decryptedData;
};

module.exports = { generateRandomString, generateRandomNumber, generateToken, verifyToken, encryptText, decryptText };
