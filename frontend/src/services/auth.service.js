import api from "../api/axios";

export const loginService=(formData)=>api.post("/auth/login",formData);
export const registerService=(formData)=>api.post("/auth/register",formData);
export const logout=()=>api.get("/auth/logout");