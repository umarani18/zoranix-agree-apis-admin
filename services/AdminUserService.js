const bcrypt = require("bcrypt");
const AdminUserDAO = require("../dao/AdminUserDao");
const { customEmail, resendVerificatioinEmail } = require("./MailService");
const { generateRandomString, generateToken } = require("./GlobalService");

class AdminUserService {

    static hashedPassword = '';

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
            const user = await AdminUserDAO.findUserByEmail(email);
            return this.sanitizeUserData(user);
        } catch (err) {
            this.handleError(err, "Error occurred while pulling your credentials");
        }
    }

    // Find user by login key
    static async findUserByLoginKey(loginkey) {
        try {
            const user = await AdminUserDAO.findUserByLoginKey(loginkey);
            return this.sanitizeUserData(user);
        } catch (err) {
            this.handleError(err, "Error occurred while pulling your credentials");
        }
    }

    // Activate user and generate token
    static async activateUser(loginkey, user) {
        try {
            await AdminUserDAO.activateUser(loginkey);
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
            const user = await AdminUserDAO.findUserByEmail(email);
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

    // Update user password
    static async updatePassword(userId, password) {
        try {
            const hashedPassword = await bcrypt.hash(password, 10);
            return await AdminUserDAO.updatePasswordById(userId, hashedPassword);
        } catch (err) {
            this.handleError(err, "Could not update password");
        }
    }

    // Deactivate user account
    static async deleteUser(userId) {
        try {
            return await AdminUserDAO.deactivateUser(userId);
        } catch (err) {
            this.handleError(err, "Could not delete user");
        }
    }

    // Forgot password and reset
    static async forgotPassword(email) {
        try {
            const user = await AdminUserDAO.findUserByEmail(email);
            if (!user) throw new Error("User not found with this email");

            const newPassword = await generateRandomString(8);
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(newPassword, salt);

            await AdminUserDAO.updateUserById(user.usr_id, { pswd: hashedPassword });
            await customEmail(user.fname, "New Password For AgreeUpon", user.email, newPassword, null);
            return true;
        } catch (err) {
            this.handleError(err, "Could not reset password");
        }
    }

    // Resend email verification link
    static async resendVerificationMail(usrId) {
        try {
            const user = await AdminUserDAO.findUserById(usrId);
            if (!user) throw new Error("User not found");
            return await resendVerificatioinEmail(user.fname, user.email, user.login_key);
        } catch (err) {
            this.handleError(err, "Could not send verification mail");
        }
    }
}

module.exports = AdminUserService;
