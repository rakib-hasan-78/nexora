import { createUserWithEmailAndPassword, sendPasswordResetEmail, signInWithEmailAndPassword, updateProfile, onAuthStateChanged, signOut, deleteUser } from "firebase/auth"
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

const authStateHandler = (cb) => {
  try {
    const stateCheckHandler = onAuthStateChanged(auth, cb);
    return stateCheckHandler;
  } catch (error) {
    console.error('Auth state error:', error);

    return null;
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

// * log out Handler

const logOutHandler =()=>{
    return signOut(auth)
}
// ** delete user 

const deleteUserHandler =()=>{

const user = auth.currentUser;

return deleteUser(user).then(() => {
  // User deleted.
  return {success:true}
}).catch((error) => {
  // An error ocurred
  // ...
  return{ success:false, error: error.message, code: error.code} 
});

}

export {
    registrationHandler,
     signinPasswordHandler, 
     forgotPasswordHandler,
     authStateHandler,
     logOutHandler,
     deleteUserHandler
    }