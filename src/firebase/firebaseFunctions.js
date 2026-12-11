import { createUserWithEmailAndPassword, sendPasswordResetEmail, signInWithEmailAndPassword, updateProfile, onAuthStateChanged } from "firebase/auth"
import { auth } from "./firebase.init"

// password based authentication signup
const registrationHandler = async (name, email,password) => {
  
    try {
        const result = await createUserWithEmailAndPassword(
            auth,
             email, 
             password
            );
        const user = result.user;
        await updateProfile(user, {
            displayName: name,
        })
        console.log(user);
        return {success: true, user}    
    } catch (error) {
        return {success:false, error: error.message, code:error.code}
    }

};
// * checking if the user is signed in 

const authStateHandler = async (cb)=>{
    try{
        const stateCheckHandler = await onAuthStateChanged(auth,cb)
        return stateCheckHandler;
    } catch (error) {
        return {
            success:false,
            code: error.code,
            message:error.message
        }
    }
}

// ** signing handler using password authentication

const signinPasswordHandler = async (email, password)=>{
    try {
        const result = await signInWithEmailAndPassword(
            auth,
        email,
    password
    );
    const user = result.user;
    return {success:true, user}
        
    } catch (error) {
        return {
            success:false,
            error:error.message,
            code:error.code
        }
    }
};

// * forgot password handler 
const forgotPasswordHandler = async(email)=>{
    return await sendPasswordResetEmail(auth, email)
}

export {
    registrationHandler,
     signinPasswordHandler, 
     forgotPasswordHandler,
     authStateHandler
    }