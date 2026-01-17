const subCategoryRelation = require("../models/SubCategoriesModel");
const questionsRelation = require("../models/QuestionsModel");
const CategoriesModel = require("../models/CategoriesModel");
class BackOfficeDAO {
  static async getCategories() {
    try {
      const dbsData = await CategoriesModel.findAll();
      return dbsData ? dbsData : null;
    } catch (err) {
      throw new Error("BackOfficeDAO::getCategories: " + err.message);
    }
  }

  static async addCategory(categoryData) {
    try {
      if (!categoryData.cat_label || categoryData.cat_status === undefined) {
        throw new Error("Missing required fields in categoryData");
      }
      const newCategory = await CategoriesModel.create(categoryData);
      return newCategory;
    } catch (err) {
      throw new Error("BackOfficeDAO::addCategory: " + err.message);
    }
  }

  static async editCategory(updateData) {
    try {
      const [updatedRows] = await CategoriesModel.update(updateData, {
        where: { agr_cat_id: updateData.agr_cat_id },
      });
      return updatedRows > 0;
    } catch (err) {
      throw new Error("BackOfficeDAO::editCategory: " + err.message);
    }
  }

  static async deleteCategory(categoryId) {
    try {
      const deletedRows = await CategoriesModel.destroy({
        where: { agr_cat_id: categoryId },
      });
      return deletedRows > 0;
    } catch (err) {
      throw new Error("BackOfficeDAO::deleteCategory: " + err.message);
    }
  }

  static async getSubCategories() {
    try {
      const dbsData = await subCategoryRelation.findAll();
      return dbsData ? dbsData : null;
    } catch (err) {
      throw new Error("BackOfficeDAO::getSubCategories:", err);
    }
  }

  static async addSubCategory(subCategoryData) {
    try {
      if (
        !subCategoryData.agr_cat_id ||
        !subCategoryData.sub_label ||
        !subCategoryData.sub_descp ||
        !subCategoryData.sub_status
      ) {
        throw new Error("Missing required fields in subCategoryData");
      }
      const newSubCategory = await subCategoryRelation.create(subCategoryData);
      return newSubCategory;
    } catch (err) {
      throw new Error("BackOfficeDAO::addSubCategory: " + err.message);
    }
  }

  static async editSubCategory(updateData) {
    try {
      const [updatedRows] = await subCategoryRelation.update(updateData, {
        where: { agr_sub_cat_id: updateData.agr_sub_cat_id },
      });
      return updatedRows > 0;
    } catch (err) {
      throw new Error("BackOfficeDAO::editSubCategory: " + err.message);
    }
  }

  static async deleteSubCategory(subCategoryId) {
    try {
      const deletedRows = await subCategoryRelation.destroy({
        where: { agr_sub_cat_id: subCategoryId },
      });
      return deletedRows > 0;
    } catch (err) {
      throw new Error("BackOfficeDAO::deleteSubCategory: " + err.message);
    }
  }

  static async getQuestionForSubCategory(subCatId) {
    try {
      const dbsData = await questionsRelation.findAll({
        where: { agr_sub_cat_id: subCatId },
        raw: true,
      });
      return dbsData ? dbsData : null;
    } catch (err) {
      throw new Error("BackOfficeDAO::getSubCategories:", err);
    }
  }
  static async addQuestion(questionData) {
    try {
      // Validate required fields before creating
      if (
        !questionData.agr_sub_cat_id ||
        !questionData.ques_label ||
        !questionData.ques_type ||
        !questionData.ques_status ||
        questionData.ques_seq === undefined
      ) {
        throw new Error("Missing required fields in questionData");
      }
      const newQuestion = await questionsRelation.create(questionData);
      return newQuestion;
    } catch (err) {
      console.error("BackOfficeDAO::addQuestion error:", err);
      throw new Error("BackOfficeDAO::addQuestion: " + err.message);
    }
  }

  static async editQuestion(updateData) {
    try {
      const [updatedRows] = await questionsRelation.update(updateData, {
        where: { agr_sub_cat_ques_id: updateData.agr_sub_cat_ques_id },
      });
      return updatedRows > 0;
    } catch (err) {
      throw new Error("BackOfficeDAO::editQuestion: " + err.message);
    }
  }

  static async deleteQuestion(questionId) {
    try {
      const deletedRows = await questionsRelation.destroy({
        where: { agr_sub_cat_ques_id: questionId },
      });
      return deletedRows > 0;
    } catch (err) {
      throw new Error("BackOfficeDAO::deleteQuestion: " + err.message);
    }
  }
}

module.exports = BackOfficeDAO;
