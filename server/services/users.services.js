const dummyData = require("../tests/dummyData.js");

exports.getAllUsers = async () => {
    try {
        const allUsers = dummyData.readUsers();

        return {
            status: true,
            code: 200,
            message: "Fetched users successfully",
            data: allUsers
        }
    } catch (error) {
        return {
            status: false,
            code: 500,
            message: "Failed to fetch all users",
            error
        }
    }
}

exports.getOneUser = async (req) => {
    try {
        const id = Number(req.params.id);
        const user = dummyData.getOneUser(id);

        if (!user) {
            return {
                status: false,
                code: 404,
                message: "User not found"
            }
        }

        return {
            status: true,
            code: 200,
            message: "Fetched user successfully",
            data: user
        }
    } catch (error) {
        return {
            status: false,
            code: 500,
            message: "Failed to fetch user",
            error
        }
    }
}

exports.createUser = async (req) => {
    try {
        console.log(req.body)
        const { name, email } = req.body;

        if (!name || !email) {
            return {
                status: false,
                code: 400,
                message: "Missing entries"
            }
        }

        const user = dummyData.createUser(req.body);

        return {
            status: true,
            code: 201,
            message: "User created",
            data: user
        }
    } catch (error) {
        return {
            status: false,
            code: 500,
            message: "Internal server error",
            error
        }
    }
}

exports.updateUser = async (req) => {
    try {
        dummyData.updateUser(req.params.id, req.body);

        return {
            status: true,
            code: 201,
            message: "Request completed"
        }
    } catch (error) {
        return {
            status: false,
            code: 500,
            message: "Internal Server Error",
            error
        }
    }
}

exports.deleteUser = async (req) => {
    try {

        dummyData.deleteUser(req.params.id);
        return {
            status: true,
            code: 201,
            message: "Request completed"
        }
    } catch (error) {
        return {
            status: false,
            code: 500,
            message: "Internal Server Error",
            error
        }
    }
}