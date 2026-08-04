import { createContext, useState } from 'react'
export const AdminAuthContext = createContext();


export const AdminAuthProvider = ({children}) => {
 
    
      const AdminInfo  = JSON.parse(localStorage.getItem("adminInfo")) ;
      const [user,setUser] = useState(AdminInfo);
      
       const login = (user) => {
        setUser(user);
       }
      const logout = () => {
        setUser(null);
        localStorage.removeItem("adminInfo");
      }

    return (
        <AdminAuthContext.Provider value={{user,login,logout}}>
            {children}
        </AdminAuthContext.Provider>
    )
};