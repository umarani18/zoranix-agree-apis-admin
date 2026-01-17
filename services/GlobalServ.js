const GlobalDAO = require("../dao/GlobalDAO");

class GlobalServ {

  // Get all subcategories
  static async getAllSubCats() {

    try {
      const dbsData = await GlobalDAO.getSubCats();
      return dbsData;
    } catch (err) {
      // Log the detailed error for debugging
      console.error("Error fetching subcategories:", err.message || err);
      // Throw a more specific error
      throw new Error("Failed to fetch subcategories from the database.");
    }

  }

}

module.exports = GlobalServ;
