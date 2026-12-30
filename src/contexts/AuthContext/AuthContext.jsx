import React, { createContext, useEffect, useState } from 'react';
import { useContext } from 'react';
import { forgotPasswordHandler, registrationHandler, signinPasswordHandler, authStateHandler, logOutHandler, imageUploadHandler,emailUpdateHandler,
     updateUserPhotoHandler, nameChangeHandler,verifyBeforeUpdateEmail, updatePasswordHandler, updateCurrentPassword, deleteUserHandler } from '../../firebase/firebaseFunctions';
import { toast } from 'react-toastify';


const AuthManagement = createContext();
export const useAuth =()=> useContext(AuthManagement);

const AuthContext = ({children}) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [authLoading, setAuthLoading] = useState(true);

useEffect(() => {
  const unsubscribe = authStateHandler((user) => {
    setCurrentUser(user);
     setAuthLoading(false);
  });

  return () => {
    if (typeof unsubscribe === 'function') {
      unsubscribe();
    }
  };
}, []);
    
    const value ={
      authLoading,
        currentUser,
        registrationHandler,
        signinPasswordHandler,
        forgotPasswordHandler,
        logOutHandler,
        imageUploadHandler,
     updateUserPhotoHandler,
     emailUpdateHandler,
     nameChangeHandler,
     verifyBeforeUpdateEmail,
     updatePasswordHandler,
     updateCurrentPassword,
     deleteUserHandler
    }
    return (
        <AuthManagement.Provider value={value}>
            {children}
        </AuthManagement.Provider>
    );
};

export default AuthContext;