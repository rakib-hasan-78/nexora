
import React, { useState } from "react";
import { FaCamera, FaUser, FaSave } from "react-icons/fa";
import { toast } from "react-toastify";
import { useAuth } from "../../../contexts/AuthContext/AuthContext";
import useDataPicker from "../../../CustomHooks/useDataPicker/useDataPicker";
import useErrors from "../../../CustomHooks/useErrors/useErrors";
import useNewsListing from "../../../CustomHooks/useNewsListing/useNewsListing";
import validator from "./../../../validation/validator/validator";


const ProfilePictureChange = () => {
    const { currentUser, updateUserPhotoHandler, imageUploadHandler } 
    = useAuth();
  const [data, , dataHandler, reset] = useDataPicker({ file: null });
  const {
    errors,
    setErrors,
    errorHandler,
    cleanErrorHandler,
    restErrorHandler,
  } = useErrors({ file: "" });

  const { isLoading, setIsLoading } = useNewsListing();
  // Profile image preview
  const [imagePreview, setImagePreview] = useState("");



  // grabbing image file
  const imageChangeHandler = (e) => {
    const { name, files } = e.target;
    const file = files[0];
    if (!file) return;
    const validations = validator(null, null, null, file);
    const result = validations[name];
    if (!result.success) {
      errorHandler(name, result.error);
      dataHandler(name, null);
      return;
    }
    dataHandler("file", file);
    cleanErrorHandler("file");
    const filePreview = URL.createObjectURL(file);
    setImagePreview(filePreview);
  };
  // ** image update handler 
  const imageUpdateHandler = (e) => {
    e.preventDefault();
    if(!currentUser) return toast.error(`please login your account first!`,{
      position:'top-center'
    })
    if(!data.file) return toast.error(`select a file first!`,{
      position:'top-center'
    })

    // ** file validation
    const result = validator(null, null, null, data.file);
    const newError= {
      file: result.file.success ? '' : result.file.error,
    }
    setErrors(newError);

    // ** valid data 

    const isValid = Object.values(newError).every(error=>error==='');
    if (!isValid) return;
    cleanErrorHandler('file');
    setIsLoading(true)
    // ** if everything is okay 
    imageUploadHandler(data.file)
    .then((result) => {
        if (!result.success) {
          return toast.error(result.error)
        }

       return updateUserPhotoHandler(result.url)
    })
    .then((result) => {
        if (!result.success) {
         throw new Error(result.error)
        }
        reset();
        restErrorHandler();
        setImagePreview(result?.url);
        toast.success('profile picture updated successfully!')
    })
    .catch(error=>{
      toast.error(error.message)
    })
    .finally(()=>{
      setIsLoading(false);
    })

  } 

  const displayedImage = imagePreview || currentUser?.photoURL || ''

  return (
    <div className="scroll-mt-6
            p-4 2xs:p-6 sm:p-8
            rounded-2xl
            bg-white/30 backdrop-blur-xl
            border border-white/40
            shadow-xl
            flex flex-col gap-6">

      <div>
        <h3 className="text-xl font-bold text-slate-800">
          Profile Picture
        </h3>

        <p className="text-sm text-slate-500 mt-1">
          Choose a new picture for your profile.
        </p>
      </div>

      <div className="flex flex-col 2xs:flex-row items-center gap-5">

        {/* Image Preview */}
        <div className="
          w-24 h-24 rounded-full
          bg-slate-200 border-4 border-blue-500
          flex items-center justify-center
          overflow-hidden shrink-0
        ">
          {displayedImage ? (
            <img
              src={displayedImage}
              alt="Profile preview"
              className="w-full h-full object-cover"
            />
          ) : (
            <FaUser className="text-4xl text-slate-400" />
          )}
        </div>

        <div className="flex flex-col gap-3 items-center 2xs:items-start">

          {/* Image Selection */}
          <label className="
            cursor-pointer flex items-center gap-2
            px-4 py-2 rounded-lg
            bg-blue-600 text-white
            hover:bg-blue-700 transition-colors
            text-sm font-medium
          ">
            <FaCamera />
            Choose Picture

            <input
              name="file"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={imageChangeHandler}
            />
          </label>

          {/* Validation Error */}
          {errors.file && (
            <p className="text-sm text-red-500">
              {errors.file}
            </p>
          )}

          {/* Upload Button - functionality later */}
          <button
          onClick={imageUpdateHandler}
            type="button"
            className="
              flex items-center gap-2
              px-5 py-2.5 rounded-lg
              bg-slate-800 text-white
              hover:bg-slate-900
              disabled:opacity-50
              disabled:cursor-not-allowed
              transition-colors font-medium text-sm
              cursor-pointer
            "
          >
          {
             isLoading ?
            <>
              <span className="loading loading-spinner loading-sm"></span>
              <span>submitting...</span>
            </> :
            <>
            <FaSave />
            Update Picture
            </>
          }
          </button>

        </div>
      </div>
    </div>
  );
};

export default ProfilePictureChange;
