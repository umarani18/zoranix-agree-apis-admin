const BackOfficeService = require("../services/BackOfficeService");
class BackOfficeController {
  static async getCategories(req, res) {
    try {
      const categoryRecords = await BackOfficeService.getCategories();

      if (categoryRecords != null) {
        return res.status(200).json({
          statusCode: 200,
          message: categoryRecords.length ? "Data found" : "No Data found",
          data: { categoryRecords },
        });
      } else {
        return res.status(500).json({
          statusCode: 500,
          message: "Access denied",
          error: "Access denied",
        });
      }
    } catch (err) {
      return res
        .status(500)
        .json({ statusCode: 500, message: err.message, error: err });
    }
  }

  static async addCategory(req, res) {
    try {
      const categoryData = req.body;
      const newCategory = await BackOfficeService.addCategory(categoryData);

      if (newCategory) {
        return res.status(201).json({
          statusCode: 201,
          message: "Category added successfully",
          data: { newCategory },
        });
      } else {
        return res.status(400).json({
          statusCode: 400,
          message: "Failed to add category",
          error: "Invalid data",
        });
      }
    } catch (err) {
      return res
        .status(500)
        .json({ statusCode: 500, message: err.message, error: err });
    }
  }

  static async editCategory(req, res) {
    try {
      const updateData = req.body;
      const updatedCategory = await BackOfficeService.editCategory(updateData);

      if (updatedCategory) {
        return res.status(200).json({
          statusCode: 200,
          message: "Category updated successfully",
          data: { updatedCategory },
        });
      } else {
        return res.status(404).json({
          statusCode: 404,
          message: "Category not found",
          error: "Not found",
        });
      }
    } catch (err) {
      return res
        .status(500)
        .json({ statusCode: 500, message: err.message, error: err });
    }
  }

  static async deleteCategory(req, res) {
    try {
      const categoryId = req.params.id;
      const deleted = await BackOfficeService.deleteCategory(categoryId);

      if (deleted) {
        return res.status(200).json({
          statusCode: 200,
          message: "Category deleted successfully",
        });
      } else {
        return res.status(404).json({
          statusCode: 404,
          message: "Category not found",
          error: "Not found",
        });
      }
    } catch (err) {
      return res
        .status(500)
        .json({ statusCode: 500, message: err.message, error: err });
    }
  }

  static async getSubCategories(req, res) {
    try {
      const subCategoryRecords = await BackOfficeService.getSubCategories();

      if (subCategoryRecords != null) {
        return res.status(200).json({
          statusCode: 200,
          message: subCategoryRecords.length ? "Data found" : "No Data found",
          data: { subCategoryRecords },
        });
      } else {
        return res.status(500).json({
          statusCode: 500,
          message: "Access denied",
          error: "Access denied",
        });
      }
    } catch (err) {
      return res
        .status(500)
        .json({ statusCode: 500, message: err.message, error: err });
    }
  }

  static async addSubCategory(req, res) {
    try {
      const subCategoryData = req.body;
      const newSubCategory = await BackOfficeService.addSubCategory(
        subCategoryData
      );

      if (newSubCategory) {
        return res.status(201).json({
          statusCode: 201,
          message: "Sub-category added successfully",
          data: { newSubCategory },
        });
      } else {
        return res.status(400).json({
          statusCode: 400,
          message: "Failed to add sub-category",
          error: "Invalid data",
        });
      }
    } catch (err) {
      return res
        .status(500)
        .json({ statusCode: 500, message: err.message, error: err });
    }
  }

  static async editSubCategory(req, res) {
    try {
      const updateData = req.body;
      const updatedSubCategory = await BackOfficeService.editSubCategory(
        updateData
      );

      if (updatedSubCategory) {
        return res.status(200).json({
          statusCode: 200,
          message: "Sub-category updated successfully",
          data: { updatedSubCategory },
        });
      } else {
        return res.status(404).json({
          statusCode: 404,
          message: "Sub-category not found",
          error: "Not found",
        });
      }
    } catch (err) {
      return res
        .status(500)
        .json({ statusCode: 500, message: err.message, error: err });
    }
  }

  static async deleteSubCategory(req, res) {
    try {
      const subCategoryId = req.params.id;
      console.log("Sub-category ID:", subCategoryId);
      const deleted = await BackOfficeService.deleteSubCategory(subCategoryId);

      if (deleted) {
        return res.status(200).json({
          statusCode: 200,
          message: "Sub-category deleted successfully",
        });
      } else {
        return res.status(404).json({
          statusCode: 404,
          message: "Sub-category not found",
          error: "Not found",
        });
      }
    } catch (err) {
      return res
        .status(500)
        .json({ statusCode: 500, message: err.message, error: err });
    }
  }

  static async getQuestionsForSubCategory(req, res) {
    try {
      const questionRecords =
        await BackOfficeService.getQuestionsForSubCategory(
          parseInt(req.url.split("=")[1])
        );

      if (questionRecords != null) {
        return res.status(200).json({
          statusCode: 200,
          message: questionRecords.length ? "Data found" : "No Data found",
          data: { questionRecords },
        });
      } else {
        return res.status(500).json({
          statusCode: 500,
          message: "Access denied",
          error: "Access denied",
        });
      }
    } catch (err) {
      return res
        .status(500)
        .json({ statusCode: 500, message: err.message, error: err });
    }
  }
  static async addQuestion(req, res) {
    try {
      const questionData = req.body;
      const newQuestion = await BackOfficeService.addQuestion(questionData);

      if (newQuestion) {
        return res.status(201).json({
          statusCode: 201,
          message: "Question added successfully",
          data: { newQuestion },
        });
      } else {
        return res.status(400).json({
          statusCode: 400,
          message: "Failed to add question",
          error: "Invalid data",
        });
      }
    } catch (err) {
      return res
        .status(500)
        .json({ statusCode: 500, message: err.message, error: err });
    }
  }

  static async editQuestion(req, res) {
    try {
      const updateData = req.body;
      const updatedQuestion = await BackOfficeService.editQuestion(updateData);

      if (updatedQuestion) {
        return res.status(200).json({
          statusCode: 200,
          message: "Question updated successfully",
          data: { updatedQuestion },
        });
      } else {
        return res.status(404).json({
          statusCode: 404,
          message: "Question not found",
          error: "Not found",
        });
      }
    } catch (err) {
      return res
        .status(500)
        .json({ statusCode: 500, message: err.message, error: err });
    }
  }

  static async deleteQuestion(req, res) {
    try {
      const questionId = req.params.id;
      const deleted = await BackOfficeService.deleteQuestion(questionId);

      if (deleted) {
        return res.status(200).json({
          statusCode: 200,
          message: "Question deleted successfully",
        });
      } else {
        return res.status(404).json({
          statusCode: 404,
          message: "Question not found",
          error: "Not found",
        });
      }
    } catch (err) {
      return res
        .status(500)
        .json({ statusCode: 500, message: err.message, error: err });
    }
  }
}

module.exports = BackOfficeController;
