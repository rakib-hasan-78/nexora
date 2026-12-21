
import React from "react";
import { FaSave } from "react-icons/fa";
import { useAuth } from "../../../contexts/AuthContext/AuthContext";
import useErrors from "../../../CustomHooks/useErrors/useErrors";
import useDataPicker from "../../../CustomHooks/useDataPicker/useDataPicker";
import useNewsListing from "../../../CustomHooks/useNewsListing/useNewsListing";
import validator from './../../../validation/validator/validator';
import { MdErrorOutline } from "react-icons/md";
import { nameChangeHandler } from "../../../firebase/firebaseFunctions";
import { toast } from "react-toastify";

const NameChange = () => {
  const {currentUser} = useAuth();
  const [
    data, ,dataHandler, reset
  ] = useDataPicker({name:''});
  const {
    errors,
    setErrors,
    errorHandler,
    cleanErrorHandler,
    restErrorHandler
  } = useErrors();
  const {isLoading, setIsLoading} = useNewsListing();
  // change handler
  const changeHandler = e=>{
    const {name, value}=e.target;
    // data grabbing....
    dataHandler(name, value);
    if (name==='name') {
      if (!value.trim()) {
        return cleanErrorHandler(name);
      }
      // setting validations
      const validations = validator(name==='name'? value:data.name, null, null, null);

      // ** extra validation=>

      if (currentUser?.displayName.trim().toLowerCase() === value.trim().toLowerCase()) {
        return setErrors(prev=>({
          ...prev,
          [name]: `existing name and changed name can't be same!`
        }))
      }

      const result = validations[name];

      if (result.success) {
        return cleanErrorHandler(name);
      }
      else{
        return errorHandler(name, result.error)
      }

    }
  }
  const nameUpdateHandler=e=>{
    e.preventDefault();
    const result = validator(data.name, null, null, null);
    const newError ={
      name: result.name.success ? '' : result.name.error
    }
    setErrors(newError);
    const isValid = Object.values(newError).every(error=> error==='');
    if(!isValid) return;
    setIsLoading(true);
    nameChangeHandler(data.name)
    .then((result) => {
      if (result.success) {
        toast.success(`Name updated to ${result.presentName}!`,{
          position:'top-center'
        });

        reset();
        restErrorHandler();
        return;
      }
    })
    .catch(error=>{
      return toast.error(error.message,{
        position:'top-center'
      })
    })
    .finally(()=>{
      setIsLoading(false);
    })
  }
  return (
    <div className="scroll-mt-6
            p-4 2xs:p-6 sm:p-8
            rounded-2xl
            bg-white/30 backdrop-blur-xl
            border border-white/40
            shadow-xl
            flex flex-col gap-6">
      {/* Full Name */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold text-slate-700">
          current Name
        </label>

        <input
          type="text"
          disabled
          value={currentUser?.displayName || ''}
          placeholder="Enter your full name"
          className="
            w-full px-4 py-3
            rounded-lg
            bg-white/70
            border border-slate-300
            outline-none
            focus:border-blue-500
            focus:ring-2 focus:ring-blue-100
            text-black/40
            italic
            cursor-not-allowed
          "
        />
      </div>

      {/* Username */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold text-slate-700">
          updated name
        </label>

        <input
          name="name"
          type="text"
          value={data.name}
          onChange={changeHandler}
          placeholder="Enter your username"
          className={
            `
            w-full px-4 py-3
            rounded-lg
            bg-white/70
            border border-slate-300
            outline-none
            ${errors.name ? 'focus:border-pink-500':'focus:border-blue-500'}
            focus:ring-2 focus:ring-blue-100
          `
          }
        />
      </div>
      {
        errors.name &&
                  <div className="w-full flex items-center space-x-1.5 pl-1 text-pink-500">
                    <MdErrorOutline />
                    <span className="text-[10px]">{errors.name}</span>
                  </div>

      }

      {/* Update Personal Information */}
      <div className="flex justify-end">
        <button
        onClick={nameUpdateHandler}
          type="button"
          disabled={errors.name || isLoading }
          className={`
            flex items-center gap-2
            px-5 py-3
            rounded-lg
            transition-colors
            font-medium text-sm
            ${errors.name || isLoading ? 'cursor-not-allowed bg-stone-700 text-stone-300':'cursor-pointer bg-blue-600 text-white hover:bg-blue-700' }
            
            
          `}
        >
        {
          isLoading ? 
          <>
            <span  className="loading loading-spinner loading-sm"></span>
            <span >updating .....</span>
          </>
          :
          <>
          <FaSave />
          Update Information
          </>
        }
        </button>
      </div>
    </div>
  );
};

export default NameChange;
