import React, { createContext } from 'react';
import { useContext } from 'react';
import { forgotPasswordHandler, registrationHandler, signinPasswordHandler } from '../../firebase/firebaseFunctions';

const AuthManagement = createContext();
export const useAuth =()=> useContext(AuthManagement);
const value ={
    registrationHandler,
    signinPasswordHandler,
    forgotPasswordHandler
}
const AuthContext = ({children}) => {
    return (
        <AuthManagement.Provider value={value}>
            {children}
        </AuthManagement.Provider>
    );
};

export default AuthContext;