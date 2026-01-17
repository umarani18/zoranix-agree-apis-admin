const bcrypt = require("bcrypt");
const UserDAO = require("../dao/UserDAO");
const { customEmail, resendVerificatioinEmail } = require("./MailService");
const { generateRandomString, generateToken } = require("./GlobalService");
const UserObj = require("../jsonObjects/mapping/UserObj");
const AgreementDetails = require("../jsonObjects/mapping/agreementDetailsObj");

class UserService {

    static hashedPassword = '';

    static async mapDbToObj(user) {
        const userObj = new UserObj();  
        userObj.usrId = user.usr_id;
        userObj.userFname = user.fname;
        userObj.userLname = user.lname;
        userObj.userEmail = user.email;
        userObj.userStatus = user.status;
        userObj.createdAt = user.created_at;
        if(user.agreement_details) {
            userObj.agreementDetails = await Promise.all(user.agreement_details.map(agr => this.mapAgrDbToObj(agr)));
        }
        return userObj;
    }
    
    static async mapAgrDbToObj(agreementDetails) {
        const agrObj = new AgreementDetails();  
        agrObj.agrTitle = agreementDetails.agr_title;
        agrObj.agrSummary = agreementDetails.agr_summary;
        agrObj.createdAt = agreementDetails.created_at;
        return agrObj;
    }



    // Utility function to handle errors
    static handleError(err, message) {
        console.error(err);  // Log error for debugging purposes
        throw new Error(message);
    }

    // Utility function to remove sensitive data
    static sanitizeUserData(user) {
        if (user) {
            delete user.pswd;
            delete user.login_key;
        }
        return user;
    }

    // Find user by email
    static async findUserByEmailSRV(email) {
        try {
            const user = await UserDAO.findUserByEmail(email);
            return this.sanitizeUserData(user);
        } catch (err) {
            this.handleError(err, "Error occurred while pulling your credentials");
        }
    }

    // Find user by login key
    static async findUserByLoginKey(loginkey) {
        try {
            const user = await UserDAO.findUserByLoginKey(loginkey);
            return this.sanitizeUserData(user);
        } catch (err) {
            this.handleError(err, "Error occurred while pulling your credentials");
        }
    }

    // Activate user and generate token
    static async activateUser(loginkey, user) {
        try {
            await UserDAO.activateUser(loginkey);
            const token = await generateToken(user.email);
            user.status = "active";
            return [{ ...this.sanitizeUserData(user), token }];
        } catch (err) {
            this.handleError(err, "Error occurred during user activation");
        }
    }

    // User sign-in
    static async signInUser(email, password) {
        try {
            const user = await UserDAO.findUserByEmail(email);
            if (!user) throw new Error("User does not exist");
            if (user.status === 'inactive') throw new Error("User account is suspended");

            const isMatch = await bcrypt.compare(password, user.pswd);
            if (!isMatch) throw new Error("Incorrect password");

            const token = await generateToken(user.email);
            return [{ ...this.sanitizeUserData(user), token }];
        } catch (err) {
            this.handleError(err, "Error during user sign-in");
        }
    }

    // Register a new user
    static async registerUser(userData, flag = "new") {
        try {
            const existingUser = await UserDAO.findUserByEmail(userData.email);
            if (flag !== "new" && existingUser) {
                return this.sanitizeUserData(existingUser);
            }
            if (existingUser) throw new Error("Email already registered");

            const randomKey = await generateRandomString(25);
            this.hashedPassword = await bcrypt.hash(userData.password, 10);

            const newUser = await UserDAO.createUser(userData, randomKey, this.hashedPassword);
            const user = this.sanitizeUserData(newUser.toJSON());
            await customEmail(userData.firstName, "Verify your email", userData.email, userData.password, randomKey);
            return user;
        } catch (err) {
            this.handleError(err, "Could not register user");
        }
    }

    // Update user password
    static async updatePassword(userId, password) {
        try {
            const hashedPassword = await bcrypt.hash(password, 10);
            return await UserDAO.updatePasswordById(userId, hashedPassword);
        } catch (err) {
            this.handleError(err, "Could not update password");
        }
    }

    // Deactivate user account
    static async deleteUser(userId) {
        try {
            return await UserDAO.deactivateUser(userId);
        } catch (err) {
            this.handleError(err, "Could not delete user");
        }
    }

    // Forgot password and reset
    static async forgotPassword(email) {
        try {
            const user = await UserDAO.findUserByEmail(email);
            if (!user) throw new Error("User not found with this email");

            const newPassword = await generateRandomString(8);
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(newPassword, salt);

            await UserDAO.updateUserById(user.usr_id, { pswd: hashedPassword });
            await customEmail(user.fname, "New Password For AgreeUpon", user.email, newPassword, null);
            return true;
        } catch (err) {
            this.handleError(err, "Could not reset password");
        }
    }

    // Resend email verification link
    static async resendVerificationMail(usrId) {
        try {
            const user = await UserDAO.findUserById(usrId);
            if (!user) throw new Error("User not found");
            return await resendVerificatioinEmail(user.fname, user.email, user.login_key);
        } catch (err) {
            this.handleError(err, "Could not send verification mail");
        }
    }

    static async getUserList() {
        try {
            const users = await UserDAO.getUserList();
            const sanitizeUsers = users.map(user => this.sanitizeUserData(user));
            const userList = await Promise.all(sanitizeUsers.map(user => this.mapDbToObj(user)));
            return userList;
        } catch (err) {
            this.handleError(err, "Could not fetch user list");
        }
    }

    static async getUserById(usrId) {
        try {
            const user = await UserDAO.findUserById(usrId);
            const sanitizeUser = this.sanitizeUserData(user);
            return await this.mapDbToObj(sanitizeUser)
        } catch (err) {
            this.handleError(err, "Could not fetch user details");
        }
    }   
}

module.exports = UserService;
