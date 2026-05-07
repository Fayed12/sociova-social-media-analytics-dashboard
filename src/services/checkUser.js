// local
import getAllUsers from "./getAllUsers";

async function checkUser(userEmail, password) {
    const users = await getAllUsers();

    const user = users.find(
        (user) => user.email === userEmail && user.password === password
    );

    return user;
}

export default checkUser;