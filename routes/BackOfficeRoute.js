const express = require("express");
const BackOfficeController = require("../controllers/BackOfficeCtrl");
const authMiddleware = require("../middleware/AuthMiddleware");

const router = express.Router();

router.get("/categories", authMiddleware, BackOfficeController.getCategories);

router.post("/categories", authMiddleware, BackOfficeController.addCategory);

router.put("/categories", authMiddleware, BackOfficeController.editCategory);

router.delete(
  "/categories/:id",
  authMiddleware,
  BackOfficeController.deleteCategory
);

router.get(
  "/sub-categories",
  authMiddleware,
  BackOfficeController.getSubCategories
);

router.post(
  "/sub-categories",
  authMiddleware,
  BackOfficeController.addSubCategory
);

router.put(
  "/sub-categories",
  authMiddleware,
  BackOfficeController.editSubCategory
);

router.delete(
  "/sub-categories/:id",
  authMiddleware,
  BackOfficeController.deleteSubCategory
);
router.get(
  "/questions",
  authMiddleware,
  BackOfficeController.getQuestionsForSubCategory
);
router.post("/questions", authMiddleware, BackOfficeController.addQuestion);

router.put("/questions", authMiddleware, BackOfficeController.editQuestion);

router.delete(
  "/questions/:id",
  authMiddleware,
  BackOfficeController.deleteQuestion
);
module.exports = router;
