const User = require("../models/UserModel");
const AgreementDetails = require("../models/AgreementDetailsModel");
const { Op } = require("sequelize");

class UserDAO {
    

    static async findUserByEmail(email) {

        try{
            const dbsData = await User.findOne({ where: { email }, raw: true });
            return (dbsData) ? dbsData : null;
        } catch (err) {
            throw new Error("UserDAO::findUserByEmail:", err);
        }
        
    }


    static async findUserById(userId) {
        try{
            const dbsData = await User.findOne(
                { 
                    where: { usr_id: userId }, 
                    include: [
                        {
                            model: AgreementDetails, // The model to include
                            as: "agreement_details"    
                        }
                    ]
                },
            );
            return (dbsData) ? dbsData : null;
        } catch (err) {
            throw new Error("UserDAO::findUserById:", err);
        }
        
    }


    static async createUser(userData, rndKey, hashedPassword) {
        
        try{
            const dbsData = await User.create(
                {
                    fname: userData.firstName,
                    lname: userData.lastName,
                    email: userData.email,
                    pswd: hashedPassword,
                    status: userData.status ? userData.status : "pending",
                    login_key: rndKey,
                }
            );
            return (dbsData) ? dbsData : null;
        } catch (err) {
            throw new Error("UserDAO::createUser:", err);
        }   

    }


    static async getUserListByIds(ids) {

        try{
            const dbsData = await User.findAll({
                where: { usr_id: { [Op.in]: ids } }, 
                attributes: { exclude: ['pswd'] }, 
                raw: true 
            });
            return (dbsData) ? dbsData : null;
        } catch (err) {
            throw new Error("UserDAO::getUserListByIds:", err);
        }
    }


    static async updateUserById(userId, data) {

        try{
            await User.update(data, { where: { usr_id: userId } });
            return true;
        } catch (err) {
            throw new Error("UserDAO::updateUserById:", err);
        }
        
    }


    static async updatePasswordById(userId, hashedPassword) {

        try{
            await User.update({ pswd: hashedPassword}, { where: { usr_id: userId } });
            return true;
        } catch (err) {
            throw new Error("UserDAO::updatePasswordById:", err);
        }
        
    }


    static async deactivateUser(userId) {

        try{
            await User.update({ status: 'deleted' }, { where: { usr_id: userId } });
            return true;
        } catch (err) {
            throw new Error("UserDAO::deactivateUser:", err);
        }

    }


    static async findUserByLoginKey(loginKey) {

        try{
            const dbsData = await User.findOne({ where: { login_key: loginKey }, raw: true });
            return (dbsData) ? dbsData : null;
        } catch (err) {
            throw new Error("UserDAO::findUserByLoginKey:", err);
        }
        
    }


    static async activateUser(loginKey) {

        try{
            const dbsData = User.update({ login_key: null, status: 'active' }, { where: { login_key: loginKey } });
            return (dbsData) ? dbsData : null;
        } catch (err) {
            throw new Error("UserDAO::activateUser:", err);
        }
        
    }


    static async getUserList(){
        try{
            const dbsData = await User.findAll({ raw: true });
            return (dbsData) ? dbsData : null;
        } catch (err) {
            throw new Error("UserDAO::getUserList:", err);
        }
    }

    static async getUserById(userId){
        try{
            const dbsData = await User.findOne({ where: { usr_id: userId }, raw: true });
            return (dbsData) ? dbsData : null;
        } catch (err) {
            throw new Error("UserDAO::getUserById:", err);
        }   
    }

}

module.exports = UserDAO;
