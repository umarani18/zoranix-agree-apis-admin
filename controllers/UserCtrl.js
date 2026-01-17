const UserService = require("../services/UserService");
const AgreementService = require("../services/AgreementService");
const { verifyToken } = require("../services/GlobalService");


class UserController {


    static async signinEP(req, res) {

        try {
            const { username, password } = req.body;
            const response = await UserService.signInUser(username, password);
            return res.status(200).json({ statusCode: 200, message: "Login successful", data: response });
        } catch (err) {
            return res.status(500).json({ statusCode: 500, message: err.message, error: err });
        }

    }



    static async signupEP(req, res) {

        try {
            const response = await UserService.registerUser(req.body);
            return res.status(201).json({ statusCode: 201, message: "Login successful", data: response });
        } catch (err) {
            return res.status(500).json({ statusCode: 500, message: err.message, error: err });
        }

    }



    static async forgotPasswordEP(req, res) {

        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ statusCode: 400, message: "Email is required." });
        }

        try {
            await UserService.forgotPassword(email);
            return res.status(200).json({ statusCode: 200, message: "Password has been emailed" });
        } catch (err) {
            return res.status(500).json({ statusCode: 500, message: err.message, error: err });
        }

    }



    static async updatePasswordEP(req, res) {

        try {
            const { usr_id, password } = req.headers;
            if (await UserService.updatePassword(usr_id, password)) {
                return res.status(200).json({ statusCode: 200, message: "Password has been emailed" });
            }
        } catch (err) {
            return res.status(500).json({ statusCode: 500, message: err.message, error: err });
        }

    }



    static async deleteAccountEP(req, res) {

        try {
            const { usr_id } = req.headers;
            if (await UserService.deleteUser(usr_id)) {
                return res.status(200).json({ statusCode: 200, message: "Account has been deleted" });
            }
        } catch (err) {
            return res.status(500).json({ statusCode: 500, message: err.message, error: err });
        }

    }



    static async validateAuthUserEp(req, res) {

        try {
            const { login_key } = req.headers;
            const user = await UserService.findUserByLoginKey(login_key);
            const apiResp = await UserService.activateUser(login_key, user);
            return res.status(200).json({ statusCode: 200, message: "Login successful", data: apiResp });

        } catch (err) {
            return res.status(500).json({ statusCode: 500, message: err.message, error: err });
        }

    }



    static async isEmailRegisteredEp(req, res) {

        try {
            const { email } = req.headers;
            const user = await UserService.findUserByEmailSRV(email);
            if (user == null) {
                return res.status(200).json({ statusCode: 200, message: "Email not found" });
            } else {
                return res.status(500).json({ statusCode: 500, message: "Email already registered" });
            }
        } catch (err) {
            return res.status(200).json({ statusCode: 200, message: "Email not found" });
        }

    }



    static async dashboardEP(req, res) {

        try {

            const { usr_id, limit } = req.headers;
            const total = await AgreementService.getAgreementCount(usr_id);
            const active = await AgreementService.getActiveAgreementCount(usr_id, "active");
            const dataList = await AgreementService.getAllAgreements(usr_id, limit);

            return res.status(200).json({ statusCode: 200, message: "Data found", total: total, active: active, dataList: dataList });

        } catch (err) {
            return res.status(500).json({ statusCode: 500, message: err.message, error: err });
        }

    }

    static async resendVerification(req, res) {
        try {
            const { usr_id } = req.headers;
            const result = await UserService.resendVerificationMail(usr_id);
            res.json({ statusCode: 200, message: "verfication mail sent successfully" });
        } catch (err) {
            return res.status(500).json({ statusCode: 500, message: err.message, error: err });
        }
    }

    static async getUserList(req, res) {
        try {
            const users = await UserService.getUserList();
            return res.status(200).json({ statusCode: 200, message: "User list fetched successfully", data: users });
        } catch (err) {
            return res.status(500).json({ statusCode: 500, message: err.message, error: err });
        }
    }

    static async getUserById(req, res) {
        try {
            const { user_id } = req.headers;
            const user = await UserService.getUserById(user_id);
            return res.status(200).json({ statusCode: 200, message: "User details fetched successfully", data: user });
        } catch (err) {
            return res.status(500).json({ statusCode: 500, message: err.message, error: err });
        }
    }
}

module.exports = UserController;
