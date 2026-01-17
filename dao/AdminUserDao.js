const AdminUser = require("../models/AdminUserModel");
const { Op } = require("sequelize");

class AdminUserDAO {
    

    static async findUserByEmail(email) {

        try{
            const dbsData = await AdminUser.findOne({ where: { email }, raw: true });
            return (dbsData) ? dbsData : null;
        } catch (err) {
            throw new Error("UserDAO::findUserByEmail:", err);
        }
        
    }


    static async findUserById(adminId) {

        try{
            const dbsData = await AdminUser.findOne({ where: { admin_id: adminId }, raw: true });
            return (dbsData) ? dbsData : null;
        } catch (err) {
            throw new Error("UserDAO::findAdminById:", err);
        }
        
    }


    static async updateUserById(adminId, data) {

        try{
            await AdminUser.update(data, { where: { admin_id: adminId } });
            return true;
        } catch (err) {
            throw new Error("UserDAO::updateUserById:", err);
        }
        
    }


    static async updatePasswordById(adminId, hashedPassword) {

        try{
            await AdminUser.update({ pswd: hashedPassword}, { where: { admin_id: adminId } });
            return true;
        } catch (err) {
            throw new Error("UserDAO::updatePasswordById:", err);
        }
        
    }


    static async deactivateUser(adminId) {

        try{
            await AdminUser.update({ status: 'deleted' }, { where: { admin_id: adminId } });
            return true;
        } catch (err) {
            throw new Error("UserDAO::deactivateUser:", err);
        }

    }


    static async findUserByLoginKey(loginKey) {

        try{
            const dbsData = await AdminUser.findOne({ where: { login_key: loginKey }, raw: true });
            return (dbsData) ? dbsData : null;
        } catch (err) {
            throw new Error("UserDAO::findUserByLoginKey:", err);
        }
        
    }


    static async activateUser(loginKey) {

        try{
            const dbsData = AdminUser.update({ login_key: null, status: 'active' }, { where: { login_key: loginKey } });
            return (dbsData) ? dbsData : null;
        } catch (err) {
            throw new Error("UserDAO::activateUser:", err);
        }
        
    }


}

module.exports = AdminUserDAO;
