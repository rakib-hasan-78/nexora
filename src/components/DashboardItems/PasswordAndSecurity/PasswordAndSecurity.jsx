
import React from "react";
import { FaLock } from "react-icons/fa";
import { useAuth } from "../../../contexts/AuthContext/AuthContext";
import useDataPicker from "../../../CustomHooks/useDataPicker/useDataPicker";
import useErrors from "../../../CustomHooks/useErrors/useErrors";
import useNewsListing from "../../../CustomHooks/useNewsListing/useNewsListing";
import validator from './../../../validation/validator/validator';
import { MdErrorOutline } from 'react-icons/md';
import { toast } from "react-toastify";


const PasswordAndSecurity = () => {
  const [data, , dataHandler, reset] = useDataPicker({
    currentPassword:'', newPassword:'', confirmPassword:''
  });
  const {
    errors,
    setErrors,
    errorHandler,
    cleanErrorHandler,
    restErrorHandler,

  } = useErrors({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
  });

  const {isLoading, setIsLoading} = useNewsListing()

  const { updateCurrentPassword} = useAuth();

  const onChangeHandler = e =>{
    const {name, value} = e.target; 
    dataHandler(name, value);
    cleanErrorHandler(name);
    const validations = validator(null,null, value, null);
    const result = validations.password;
    if (name==='currentPassword'|| name==='newPassword' || name==='confirmPassword') {
      if(!value) return cleanErrorHandler(name)
    }
    if (!result.success) {
      return errorHandler(name, result.error);
    }
    return cleanErrorHandler(name)
  }
  
  // update handler

  const passwordChangeHandler =(e)=>{
    e.preventDefault();
    const result = validator(null, null, data.confirmPassword, null);
    const newError={
      currentPassword: data.currentPassword ?
      '': 
      'current password is required!',
      newPassword: !result.password.success ? 
      result.password.error : 
      data.currentPassword === data.newPassword ?
      `existing password & new password can't be same!` 
      : 
      '', 
      confirmPassword: data.confirmPassword ? 
                      data.newPassword === data.confirmPassword ? 
                      '' : 
                      'passwords did not match!' : 'please confirm new password!'      
    }
    setErrors(newError)
    const isValid = Object.values(newError).every(error=>
      error===''
    );

    if (!isValid) return;

    setIsLoading(true);
    updateCurrentPassword(data.currentPassword, data.confirmPassword)
    .then(result=>{
      if (result.success) {
        toast.success(`Password changed successfully!`,{
          position:'top-center'
        });
        reset();
        restErrorHandler();
        return 
      }
      else {
        toast.error(result.error, {
          position:'top-center'
        })
        return
      }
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
      {[{label:"Current Password", name:"currentPassword"},{label:"New Password", name:'newPassword'}, {label:"Confirm New Password", name:'confirmPassword'}].map(({label, name}) => (
        <div key={name} className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-slate-700">
            {label}
          </label>

          <input
          onChange={onChangeHandler}
          name={name}
          value={data[name]}
            type="password"
            placeholder={label}
            className="
              w-full px-4 py-3
              rounded-lg bg-white/70
              border border-slate-300
              outline-none
              focus:border-blue-500
            "
          />
          {
            errors[name] &&
            <div className="w-full flex flex-row items-center space-x-1.5 pl-1 text-pink-500">
            <MdErrorOutline />
            <span className="text-[10px]">
              {errors[name]}
            </span>
            </div>
          }
        </div>
       
      ))}

      {/* Change Password */}
      <div className="flex justify-end">
        <button
        onClick={passwordChangeHandler}
          disabled={isLoading ||
           !data.currentPassword ||
            !data.newPassword ||
             !data.confirmPassword}
          type="button"
          className={`
            flex items-center gap-2
            px-5 py-3 rounded-lg
             text-white
            
            transition-colors
            font-medium text-sm
            ${  isLoading ||
  !data.currentPassword ||
  !data.newPassword ||
  !data.confirmPassword ? 
            'bg-zinc-600 cursor-not-allowed'
            :
            'bg-blue-600 hover:bg-blue-700 cursor-pointer'
            }
          `}
        >
        {
          isLoading ? 
          <>
            <span className="loading loading-spinner loading-sm"></span>
            <span>Updating...</span>
          </>
          :
          <>
          <FaLock />
          Change Password
          </>
        }
        </button>
      </div>
    </div>
  );
};

export default PasswordAndSecurity;
