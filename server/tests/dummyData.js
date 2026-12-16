const fs = require("fs");
const path = require("path");

const filepath = path.join(__dirname, "users.txt");

const updateFile = (users) => {
    fs.writeFileSync(filepath, JSON.stringify(users, null, 2));
}

const readUsers = () => {
    const usersBuffer = fs.readFileSync(filepath);
    return JSON.parse(usersBuffer.toString());
};

const createUser = ({ name, email }) => {
    const id = Date.now();
    const users = readUsers();
    users.push({
        id, name, email
    })

    updateFile(users);
    return { id, name, email }
}

const getOneUser = (id) => {
    const users = readUsers(filepath);
    const user = users.find(user => Number(user.id) === Number(id));
    return user;
}

const updateUser = (id, updatedData) => {
    const users = readUsers();

    const updatedUsers = users.map(user =>
        Number(user.id) === Number(id) ? { ...user, ...updatedData } : user
    );

    updateFile(updatedusers);
}

const deleteUser = (id) => {
    const users = readUsers();

    const filteredUsers = users.filter(user => Number(user.id) !== Number(id));

    updateFile(filteredUsers);
}

module.exports = {
    readUsers,
    createUser,
    getOneUser,
    updateUser,
    deleteUser,
}