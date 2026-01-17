const multer = require('multer');
const fs = require('fs').promises;
const path = require('path');

// Define storage folder path
const storageFolder = process.env.FILESTORAGEFOLDER;



// Ensure the storage folder exists (async check & create)
async function ensureStorageFolder() {
  try {
    await fs.mkdir(storageFolder, { recursive: true });
  } catch (err) {
    console.error('Error creating storage folder:', err);
  }
}


// Multer storage configuration for general uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, storageFolder),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueName = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}${ext}`;
    cb(null, uniqueName);
  },
});


// Initialize Multer upload middleware
const upload = multer({ storage });

// Ensure the folders exist when the application starts
ensureStorageFolder();

module.exports = { upload, storageFolder };
