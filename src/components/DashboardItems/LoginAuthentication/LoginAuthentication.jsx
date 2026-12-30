import React from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { MdErrorOutline } from "react-icons/md";
import useDataPicker from "../../../CustomHooks/useDataPicker/useDataPicker";
import useErrors from "../../../CustomHooks/useErrors/useErrors";
import useNewsListing from "../../../CustomHooks/useNewsListing/useNewsListing";
import useToggle from "../../../CustomHooks/useToggle/useToggle";
import { PiEyeThin, PiEyeSlashThin } from "react-icons/pi";
import validator from './../../../validation/validator/validator';
import { useAuth } from "../../../contexts/AuthContext/AuthContext";
import { toast } from "react-toastify";

const LoginAuthentication = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [toggle, toggleHandler] = useToggle();
  const {isLoading, setIsLoading} = useNewsListing();
  const [data, , dataHandler, reset] = useDataPicker({
    email: "",
    password: "",
  });
  const {
    errors,
    setErrors,
    errorHandler,
    cleanErrorHandler,
    restErrorHandler,
  } = useErrors({ email: "", password: "" });

  const { signinPasswordHandler} = useAuth()

  //handler for field changing according to validation 

  const onChangeHandler = (e)=>{
    const {name, value} = e.target;
    // taking data from UI 
    dataHandler(name, value);
    // checking value according to validation 
    if (name==='email' || name==='password') {
      if (!value.trim()) {
        cleanErrorHandler(name);
        return
      }
      const validations = validator(null, name==='email'? value: data.email, name==='password'? value: data.password, null);

      const results = validations[name];
      // checking 1 by 1 of items and all the condition implemented
      if (results.success) {
        
        cleanErrorHandler(name);

      } else {
        errorHandler(name, results.error);
      }
    }
  }

  // submitting handler 

  const onSubmitHandler = (e)=>{
    // prevent reload
    e.preventDefault();
    // checking validation 
    const result = validator(null, data.email, data.password,null);
    // new error object 
    const newError ={
      email: result.email.success ? '' : result.email.error,
      password: result.password.success ? '' : result.password.error
    }
    setErrors(newError);
    const isValid = Object.values(newError).every(error=>
      error === ''
    );
    if (!isValid) return;
    // logics for execution the next level
    // loading starts in button
    setIsLoading(true);
     signinPasswordHandler(data.email, data.password)
     .then((result) => {
      if (result.success) {
        // user from server 
        const user = result.user;
        const customUser = user.displayName.split(' ')[0];
        toast.success(`Welcome back ${customUser}!`,{
          position:'top-right'
        })
        navigate(location.state?.from || '/', { replace: true });
        // reset the field
        reset();
        // reset validation 
        restErrorHandler();
        return;
      } else {
        return toast.error(result.error)
      }
     })
      .finally(()=>{
        setIsLoading(false);
      })

  }



  return (
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="pt-7 flex items-center justify-center">
        <h2>login your account</h2>
      </div>
      <div className="card-body">
        <form
        onSubmit={onSubmitHandler}
         className="fieldset"
         >
          <label className="label">Email</label>
          <input
          value={data.email}
          onChange={onChangeHandler}
            name="email"
            type="email"
            className={`input outline-0
            ${errors.email ? 'border-pink-500':''}
            `}
            placeholder="Email"
          />
          {
            errors.email &&
          <div className="w-full flex items-center space-x-1.5 pl-1 text-pink-500">
            <MdErrorOutline />
            <span className="text-[10px]">{errors.email}</span>
          </div>
          }
          <label className="label">Password</label>
          <div className="w-auto relative">
          <input
          value={data.password}
          onChange={onChangeHandler}
            name="password"
            type={toggle ? 'text' :'password'}
            className={`input outline-0
            ${errors.password ? 'border-pink-500' : ''}
            `}
            placeholder="Password"
          />
          <span 
          onClick={toggleHandler} 
          className="absolute right-5 top-1/2 -translate-y-1/2 cursor-pointer">{toggle ?
          <PiEyeSlashThin className="text-sm" />
          :
          <PiEyeThin className="text-sm" />
           }</span>
          </div>
          {
          errors.password &&
          <div className="w-full flex items-center space-x-1.5 pl-1 text-pink-500">
            <MdErrorOutline />
            <span className="text-[10px]">{errors.password}</span>
          </div>

          }
          <div>
            <span className="link link-hover">Forgot password?</span>
          </div>
          <button  type="submit" className="btn btn-neutral mt-4">
          {
            isLoading ?
            <>
              <span className="loading loading-spinner loading-sm"></span>
              <span>submitting...</span>
            </> :
            'Login'
            
          }
          </button>
        </form>
      </div>
      <div className="flex flex-col px-4 space-y-2.5 pb-7">
        <h4 className="text-center">or</h4>

        {/* Google */}
        <button className="btn bg-white text-black border-[#e5e5e5]">
          <svg
            aria-label="Google logo"
            width="16"
            height="16"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
          >
            <g>
              <path d="m0 0H512V512H0" fill="#fff"></path>
              <path
                fill="#34a853"
                d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
              ></path>
              <path
                fill="#4285f4"
                d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
              ></path>
              <path
                fill="#fbbc02"
                d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
              ></path>
              <path
                fill="#ea4335"
                d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
              ></path>
            </g>
          </svg>
          Login with Google
        </button>

        {/* GitHub */}
        <button className="btn bg-black text-white border-black">
          <svg
            aria-label="GitHub logo"
            width="16"
            height="16"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <path
              fill="white"
              d="M12,2A10,10 0 0,0 2,12C2,16.42 4.87,20.17 8.84,21.5C9.34,21.58 9.5,21.27 9.5,21C9.5,20.77 9.5,20.14 9.5,19.31C6.73,19.91 6.14,17.97 6.14,17.97C5.68,16.81 5.03,16.5 5.03,16.5C4.12,15.88 5.1,15.9 5.1,15.9C6.1,15.97 6.63,16.93 6.63,16.93C7.5,18.45 8.97,18 9.54,17.76C9.63,17.11 9.89,16.67 10.17,16.42C7.95,16.17 5.62,15.31 5.62,11.5C5.62,10.39 6,9.5 6.65,8.79C6.55,8.54 6.2,7.5 6.75,6.15C6.75,6.15 7.59,5.88 9.5,7.17C10.29,6.95 11.15,6.84 12,6.84C12.85,6.84 13.71,6.95 14.5,7.17C16.41,5.88 17.25,6.15 17.25,6.15C17.8,7.5 17.45,8.54 17.35,8.79C18,9.5 18.38,10.39 18.38,11.5C18.38,15.32 16.04,16.16 13.81,16.41C14.17,16.72 14.5,17.33 14.5,18.26C14.5,19.6 14.5,20.68 14.5,21C14.5,21.27 14.66,21.59 15.17,21.5C19.14,20.16 22,16.42 22,12A10,10 0 0,0 12,2Z"
            ></path>
          </svg>
          Login with GitHub
        </button>
        <span className="font-semibold text-center text-xs">
          Dont’t Have An Account ?
          <Link
            className="text-accent-secondary px-2 text-blue-400 hover:text-blue-600 hover:underline transition-all ease-in-out delay-150 "
            to={`/auth/registration`}
          >
            Register
          </Link>
        </span>
      </div>
    </div>
  );
};

export default LoginAuthentication;
