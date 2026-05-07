// axios
import axios from "axios";

// api url
const API_URL = "http://localhost:3000/users"

// get all users
const getAllUsers = async () => {
    try {
        const response = await axios.get(API_URL);

        return response.data;
    } catch (error) {
        console.error("Error fetching users:", error);
        throw error;
    }
}

export default getAllUsers;