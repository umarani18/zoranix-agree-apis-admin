const express = require("express");
const AgreementController = require("../controllers/AgreementCtrl");
const authMiddleware = require("../middleware/AuthMiddleware");
const signParticipantEP = require("../controllers/ParticipantsCtrl");
const router = express.Router();

const multer = require('multer');
const upload = multer({ storage: multer.memoryStorage(), limits: 500000 });

router.post("/guest", upload.single("file"), AgreementController.guestCreateAgreement);
router.post("/create", authMiddleware, upload.single("file"), AgreementController.createAgreement);
router.get("/list", authMiddleware, AgreementController.getAllAgreements);
//router.get("/", authMiddleware, AgreementController.getAgreement);
router.get("/read", authMiddleware, AgreementController.getUserAgreement);
router.put("/update", authMiddleware, AgreementController.updateAgreement);
router.put("/remove-file", authMiddleware, AgreementController.removeAgreementFile);
router.delete("/", authMiddleware, AgreementController.deleteAgreement);

router.get("/all-amendments", authMiddleware, AgreementController.getAllAmendments);
router.put("/add-amendment", authMiddleware, AgreementController.addAgreementAmendment);
router.put("/amendment-update", authMiddleware, AgreementController.updateAgreementAmendment);
router.delete("/amendment-delete", authMiddleware, AgreementController.deleteAmendments);
router.get('/file', authMiddleware, AgreementController.getAgreementFile)
router.post('/add-file', authMiddleware, upload.single("file"), AgreementController.addFileInAgreement)
router.delete('/remove-file', authMiddleware, AgreementController.removeFileFromAgreement)

module.exports = router;
