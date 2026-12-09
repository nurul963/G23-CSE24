import React, { createContext, useContext, useEffect, useState } from 'react'
const AuthContext=createContext();
export const useAuth=()=>useContext(AuthContext);

const Authprovider = ({children}) => {
    const [token,setToken]=useState(null);
    useEffect(()=>{
        if(!token){
            setToken(sessionStorage.getItem("authorization"));
        }
    },[token])
  return (
    <AuthContext.Provider value={{token,setToken}}>
        {children}
    </AuthContext.Provider>
  )
}

export default Authprovider