const express = require("express");
const ParticipantsController = require("../controllers/ParticipantsCtrl");
const authMiddleware = require("../middleware/AuthMiddleware");

const router = express.Router();


router.post("/participant", authMiddleware, ParticipantsController.addParticipantsEP);
router.put("/participant", authMiddleware, ParticipantsController.updateParticipantsEP);
router.delete("/participant", authMiddleware, ParticipantsController.deleteParticipantEP);
router.get("/participants", authMiddleware, ParticipantsController.getParticipantsEP);
router.put("/sign-agreement", authMiddleware, ParticipantsController.signParticipantEP);
router.put("/sign-amendment", authMiddleware, ParticipantsController.signAmendmentEP);

module.exports = router;
