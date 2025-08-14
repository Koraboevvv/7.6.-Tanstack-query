import axios from "axios";

export const api = axios.create({
    baseURL: "https://dummyjson.com/"
})

export const api2 = axios.create({
    baseURL: "https://6852a7200594059b23ce857f.mockapi.io/"
})