import { createUserWithEmailAndPassword, sendPasswordResetEmail, signInWithEmailAndPassword, updateProfile } from "firebase/auth"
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

export {registrationHandler, signinPasswordHandler, forgotPasswordHandler}