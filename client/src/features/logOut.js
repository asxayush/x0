import api from "../../utils/axios.js"

export const logOut = async () => {
    try {
        const {data} = await api.get("/api/auth/logout");
        return data
    } catch (error) {
        console.error("Logout Error:", error);
        return []
    }
}