const BackOfficeDAO = require("../dao/BackOfficeDAO");
class BackOfficeService {
  // Generic method for handling database operations
  static async handleDBOperation(dbMethod, ...params) {
    try {
      return await dbMethod(...params);
    } catch (err) {
      throw new Error(`Database operation failed: ${err.message}`);
    }
  }

  // Get all categories
  static async getCategories() {
    return this.handleDBOperation(BackOfficeDAO.getCategories);
  }

  // Add a new category
  static async addCategory(categoryData) {
    return this.handleDBOperation(BackOfficeDAO.addCategory, categoryData);
  }

  // Edit an existing category
  static async editCategory(updatedCategoryData) {
    return this.handleDBOperation(
      BackOfficeDAO.editCategory,
      updatedCategoryData
    );
  }

  // Delete a category
  static async deleteCategory(categoryId) {
    return this.handleDBOperation(BackOfficeDAO.deleteCategory, categoryId);
  }
  // Get Sub categories
  static async getSubCategories() {
    return this.handleDBOperation(BackOfficeDAO.getSubCategories);
  }
  // Add a new sub-category
  static async addSubCategory(subCategoryData) {
    return this.handleDBOperation(
      BackOfficeDAO.addSubCategory,
      subCategoryData
    );
  }

  // Edit an existing sub-category
  static async editSubCategory(updatedSubCategoryData) {
    return this.handleDBOperation(
      BackOfficeDAO.editSubCategory,
      updatedSubCategoryData
    );
  }

  // Delete a sub-category
  static async deleteSubCategory(subCategoryId) {
    return this.handleDBOperation(
      BackOfficeDAO.deleteSubCategory,
      subCategoryId
    );
  }

  // Get Sub categories
  static async getQuestionsForSubCategory(subCatId) {
    return this.handleDBOperation(
      BackOfficeDAO.getQuestionForSubCategory,
      subCatId
    );
  }
  // Add a new question
  static async addQuestion(questionData) {
    console.log("Adding question with data:", questionData);
    return this.handleDBOperation(BackOfficeDAO.addQuestion, questionData);
  }

  // Edit an existing question
  static async editQuestion(updatedData) {
    return this.handleDBOperation(BackOfficeDAO.editQuestion, updatedData);
  }

  // Delete a question
  static async deleteQuestion(questionId) {
    return this.handleDBOperation(BackOfficeDAO.deleteQuestion, questionId);
  }
}
module.exports = BackOfficeService;
