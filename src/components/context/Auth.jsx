import { createContext, useState } from "react";

export const   UserAuthContext = createContext();

export const UserAuthProvider = ({children}) => {
    const userInfo  = JSON.parse(localStorage.getItem("userInfo")) ;
    const [user,setUser] = useState(userInfo);
        const login = (user) => {
        setUser(user);
       }
        const logout = () => {
        setUser(null);
        localStorage.removeItem("userInfo");
      }
    return (
        <UserAuthContext.Provider value={{user,login,logout}}>
            {children}
        </UserAuthContext.Provider>
    )
};