import React, { createContext, useEffect, useState } from 'react';
import { useContext } from 'react';
import { forgotPasswordHandler, registrationHandler, signinPasswordHandler, authStateHandler } from '../../firebase/firebaseFunctions';
import { toast } from 'react-toastify';


const AuthManagement = createContext();
export const useAuth =()=> useContext(AuthManagement);

const AuthContext = ({children}) => {
    const [currentUser, setCurrentUser] = useState(null);


    useEffect(()=>{
        const unsubscribe = authStateHandler((user)=>{
            if (user) {
                setCurrentUser(user);
                toast.success(`welcome back, ${user.displayName.split(' ')[0]}`,{
                    position:'top-right'
                })
                return
            }
            return ()=> unsubscribe?.()
        })
    },[])
    
    const value ={
        currentUser,
        registrationHandler,
        signinPasswordHandler,
        forgotPasswordHandler,
        
    }
    return (
        <AuthManagement.Provider value={value}>
            {children}
        </AuthManagement.Provider>
    );
};

export default AuthContext;