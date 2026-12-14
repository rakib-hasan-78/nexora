import { createUserWithEmailAndPassword, sendPasswordResetEmail, signInWithEmailAndPassword, updateProfile, onAuthStateChanged, signOut, deleteUser } from "firebase/auth"
import { auth, storage  } from "./firebase.init"
import {
  ref,
  uploadBytes,
  getDownloadURL
} from "firebase/storage";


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


// image upload handler 

const imageUploadHandler = (file, userId) => {
  const imageRef = ref(
    storage,
    `profileImages/${userId}/${file.name}`
  );

  return uploadBytes(imageRef, file)
    .then((result) => getDownloadURL(result.ref))
    .then((url) => ({
      success: true,
      url
    }))
    .catch((error) => ({
      success: false,
      error: error.message
    }));
};

// image update Handler

 const updateUserPhotoHandler = (photoURL) => {
  const user = auth.currentUser;

  if (!user) {
    return Promise.resolve({
      success: false,
      error: "No authenticated user found!"
    });
  }

  return updateProfile(user, { photoURL })
    .then(() => ({
      success: true
    }))
    .catch((error) => ({
      success: false,
      error: error.message
    }));
};

export {
    registrationHandler,
     signinPasswordHandler, 
     forgotPasswordHandler,
     authStateHandler,
     logOutHandler,
     deleteUserHandler,
     imageUploadHandler,
     updateUserPhotoHandler
    }