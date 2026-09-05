import axios from "axios";

// Configured Axios client instance with base URL and cookie credentials
export const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    
    withCredentials: true,

    headers: {
        "Content-Type": "application/json",
    },
});