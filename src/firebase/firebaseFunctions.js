import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  updateProfile,
  onAuthStateChanged,
  signOut,
  deleteUser,
  verifyBeforeUpdateEmail,
  updatePassword,
  EmailAuthProvider,
  reauthenticateWithCredential,
} from "firebase/auth";
import { auth } from "./firebase.init";

// password based authentication signup
const registrationHandler = async (name, email, password) => {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    const user = result.user;
    await updateProfile(user, {
      displayName: name,
    });
    return { success: true, user };
  } catch (error) {
    return { success: false, error: error.message, code: error.code };
  }
};
// * checking if the user is signed in

const authStateHandler = (cb) => {
  try {
    const stateCheckHandler = onAuthStateChanged(auth, cb);
    return stateCheckHandler;
  } catch (error) {
    console.error("Auth state error:", error);

    return null;
  }
};

// ** signing handler using password authentication

const signinPasswordHandler = async (email, password) => {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    const user = result.user;
    return { success: true, user };
  } catch (error) {
    return {
      success: false,
      error: error.message,
      code: error.code,
    };
  }
};

// * forgot password handler
const forgotPasswordHandler = async (email) => {
  return await sendPasswordResetEmail(auth, email);
};

// * log out Handler

const logOutHandler = () => {
  return signOut(auth);
};
// ** delete user

const deleteUserHandler = (password) => {
  const user = auth.currentUser;
  if (!user) {
    return Promise.resolve({
      success: false,
      error:'account is not authenticated!'
    })
  }

  const credential = EmailAuthProvider.credential(
    user.email,
    password
  )

  return reauthenticateWithCredential(user, credential)
        .then(()=>{
          return deleteUser(user)
        })
        
        .then(() => {
        // User deleted.
        return { success: true };
        })
      .catch((error) => {
        // An error occurred
      return { success: false, error: error.message, code: error.code };
      });
};

// image upload handler

// Cloudinary image upload
const imageUploadHandler = (file) => {
  // ** data base name
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  //**  data preset name
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;
  
  // * image from from

  const formData = new FormData();

  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);

  return fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
    method: "POST",
    body: formData,
  })
    .then((response) =>
      response.json().then((result) => {
        if (!response.ok || !result.secure_url) {
          throw new Error(result.error?.message || "Image upload failed!");
        }
        return {
          success: true,
          url: result.secure_url,
        };
      }),
    )
    .catch((error) => ({
      success: false,
      error: error.message,
    }));
};

// image update Handler

const updateUserPhotoHandler = (photoURL) => {
  const user = auth.currentUser;

  //   checking if the account is authentic
  if (!user) {
    return Promise.resolve({
      success: false,
      message: "please confirm your login!",
    });
  }
  return updateProfile(user, { photoURL })
    .then(() => ({
      success: true,
      url: photoURL,
    }))
    .catch((error) => ({
      success: false,
      error: error.message,
      code: error.code,
    }));
};
// ** name update function
const nameChangeHandler = (name) => {
  const user = auth.currentUser;
  if (!user) {
    return Promise.resolve({
      success: false,
      message: "please confirm your login",
    });
  }
  return updateProfile(user, { displayName: name })
    .then(() => {
      return { success: true, presentName: user.displayName };
    })
    .catch((error) => {
      return { success: false, error: error.message, code: error.code };
    });
};

const emailUpdateHandler = (newEmail) => {
  const user = auth.currentUser;

  if (!user) {
    return Promise.resolve({
      success: false,
      message: "Please sign in first!",
    });
  }

  return verifyBeforeUpdateEmail(user, newEmail)
    .then(() => ({
      success: true,
      email: newEmail,
    }))
    .catch((error) => ({
      success: false,
      error: error.message,
      code: error.code,
    }));
};

// updatePassword handler 

const updatePasswordHandler =(user, newPassword)=>{
  return updatePassword(user, newPassword)
  .then(()=>{
    return {success:true}
  }).catch((error)=>{
    return{success:false, error:error.message, code:error.code}
  })
}

const updateCurrentPassword=(currentPassword, newPassword)=>{
  const user = auth.currentUser;
  if (!user) {
    return Promise.resolve({
      success:false,
      error:'No authenticated user found!'
    })
  }
  const userCredential = EmailAuthProvider.credential(
    user.email,  currentPassword
  );

  return reauthenticateWithCredential(user, userCredential)
        .then(()=>{
         return updatePasswordHandler(user, newPassword)
        })
        .catch((error)=>{
          return {
            success:false,
            code: error.code,
            error:error.message
          }
        })

}


export {
  registrationHandler,
  signinPasswordHandler,
  forgotPasswordHandler,
  authStateHandler,
  logOutHandler,
  deleteUserHandler,
  imageUploadHandler,
  updateUserPhotoHandler,
  nameChangeHandler,
  emailUpdateHandler,
  verifyBeforeUpdateEmail,
  updatePasswordHandler,
  updateCurrentPassword
};
