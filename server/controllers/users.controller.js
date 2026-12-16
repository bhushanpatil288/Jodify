const usersService = require("../services/users.services.js");

exports.getAllUsersController = async (_, res) => {
    try {
        const result = await usersService.getAllUsers();

        if (!result.status) {
            throw new Error(result.error);
        }

        res.status(result.code).json({
            status: result.status ? "Success" : "Failed",
            data: result.data
        })
    } catch (error) {
        throw new Error("Error occured while fetching users data");
    }
}

exports.getOneUsersController = async (req, res) => {
    try {
        const result = await usersService.getOneUser(req);

        if (!result.status) {
            return res.status(result.code).json({
                status: "Failed",
                message: result.message
            });
        }

        res.status(result.code).json({
            status: result.status ? "Success" : "Failed",
            data: result.data
        })
    } catch (err) {
        throw new Error("Error occured while fetching user data");
    }
}

exports.createUsersController = async (req, res) => {
    try {
        console.log(req.body)
        const result = await usersService.createUser(req);

        if (!result) {
            return res.status(result.code).json({
                status: "Failed",
                message: result.message
            })
        }

        res.status(result.code).json({
            status: result.status ? "Success" : "Failed",
            data: result.data
        })
    } catch (err) {
        throw new Error("Error occured while creating a user");
    }
}

exports.updateUsersController = async (req, res) => {
    try {
        const result = await usersService.updateUser(req);
        res.status(result.code).json({
            status: result.status ? "Success" : "Failed",
            message: result.message
        })
    } catch (error) {
        throw new Error("Error occured while updating a user");
    }
}

exports.deleteUsersController = async (req, res) => {
    try {
        const result = await usersService.deleteUser(req);
        res.status(result.code).json({
            status: result.status ? "Success" : "Failed",
            message: result.message
        })
    } catch (error) {
        throw new Error("Error occured while deleting a user");
    }
}