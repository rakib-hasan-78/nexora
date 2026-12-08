
import React from "react";
import useDataPicker from './../../../CustomHooks/useDataPicker/useDataPicker';
import useErrors from "../../../CustomHooks/useErrors/useErrors";
import validator from './../../../validation/validator/validator';
import { toast } from "react-toastify";
import useNewsListing from "../../../CustomHooks/useNewsListing/useNewsListing";

const ContactForm = () => {
  const {isLoading,setIsLoading} = useNewsListing()
  const [data, ,dataHandler, reset] = useDataPicker({
    name:'',
    email:'',
    message:'',
    checked:false
    
  });

  // error state 

  const {
        errors,
        setErrors, 
        errorHandler,
        cleanErrorHandler,
        restErrorHandler
  } = useErrors({
    name:'',
    email:'',
    checked: '',
  })

  // change handle 

  const onChangeHandler =(e)=>{
    // grab values
    const {name,value, checked, type} = e.target;
    // differentiating whether it will be value or checked
    const fieldValue = type ==="checkbox" ? checked : value;
    // grabbing data from UI
    dataHandler(name, fieldValue);

    //**  using validator to validate the data

    // validation check for name and email

if (name === 'name' || name === 'email') {

  if (!value.trim()) {
    cleanErrorHandler(name);
    return;
  }

  const result = validator(
    name === 'name' ? value : data.name,
    name === 'email' ? value : data.email,
    null,
    null
  );

  const validation = result[name];

  if (validation.success) {
    cleanErrorHandler(name);
  } else {
    errorHandler(name, validation.error);
  }
}
    // validation check for checkbox

    if (name==='checked') {
      cleanErrorHandler('checked')
    }

  }
  // submit handler 
  const submitHandler = (e)=>{
    // preventing rendering 
    e.preventDefault();
    const result = validator(
      data.name, 
      data.email, 
      null);

    // collecting all errors

    const allErrors = {
      name: result.name.success? '' : result.name.error,
      email: result.email.success? '': result.email.error,
      checked: data.checked ?
      ""
      : 
      'please accept Our T&C!'
    }
    // updating all errors 
    setErrors(allErrors)
    // checking if all fields are valid 

    const isValid = Object.values(allErrors).every(error=>
      error===''
    )
    if (!isValid) return;

    // loading start
    setIsLoading(true);
    // usable data
    const dataUsable={
      name: data.name,
      email:data.email,
      message:data.message,
      checked:data.checked
    }
    
    restErrorHandler({ 
      name:'', email:'', checked: ''
    });
    setTimeout(()=>{
      toast.success(`Hey ${data.name}! message sent successfully.`,{
        position:'top-center'
      });
      setIsLoading(false);
      reset();
      console.log(dataUsable);
    },[1000])
    return;


  }

  return (
    <div className="w-full min-w-0 flex items-center justify-center">

      <form
      onSubmit={submitHandler}
       className="w-full min-w-0 flex flex-col gap-3 2xs:gap-4 sm:gap-5" action="#">

        {/* Name */}
        <div className={`w-full min-w-0 `}>

          <label
            htmlFor="contact-name"
            className="fieldset-legend text-zinc-300 text-xs 2xs:text-sm sm:text-base mb-1"
          >
            your name
          </label>
          <div className={``}>
          <input
            id="contact-name"
            type="text"
            name="name"
            className={`glass-effect w-full min-w-0 p-2.5 2xs:p-3 sm:p-3.5 text-xs 2xs:text-sm sm:text-base ${errors.name ? 'border-2 border-pink-500':'border border-white/30'} `}
            value={data.name}
            onChange={onChangeHandler}
            placeholder="Type here"
          />
          </div>
          {
            errors.name &&
            <div className="w-full flex py-1.5">
              <span className="text-pink-600 font-semibold text-sm uppercase pl-2">
                {errors.name}
              </span>
            </div>

          }

        </div>

        {/* Email */}
        <div className="w-full min-w-0">

          <label
            htmlFor="contact-email"
            className="fieldset-legend text-zinc-300 text-xs 2xs:text-sm sm:text-base mb-1"
          >
            your email
          </label>

          <div className="relative glass-effect flex items-center gap-2 w-full min-w-0 px-2.5 2xs:px-3 sm:px-4 py-2.5 2xs:py-3 sm:py-3.5">

            <svg
              className="h-3.5 2xs:h-4 sm:h-5 shrink-0 opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
              </g>
            </svg>

            <input
              id="contact-email"
              name="email"
              value={data.email}
              onChange={onChangeHandler}
              className="flex-1 w-full min-w-0 bg-transparent outline-none text-xs 2xs:text-sm sm:text-base z-10"
              type="email"
              placeholder="mail@site.com"
              required
            />

          </div>
          {
          errors.email && 
           <div className="w-full flex py-1.5">
            <span className="text-pink-600 font-semibold text-sm pl-2">
            {errors.email}
            </span>
          </div>
          }

        </div>

        {/* Message */}
        <div className="w-full min-w-0">

          <label
            htmlFor="contact-message"
            className="fieldset-legend text-zinc-300 text-xs 2xs:text-sm sm:text-base mb-1"
          >
            your message
          </label>

          <textarea
            id="contact-message"
            value={data.message}
            onChange={onChangeHandler}
            name="message"
            className="glass-effect w-full min-w-0 min-h-28 2xs:min-h-32 sm:min-h-36 p-2.5 2xs:p-3 sm:p-3.5 text-xs 2xs:text-sm sm:text-base"
            placeholder="Write your message here..."
          ></textarea>

        </div>

        {/* Terms and conditions */}
        <div className="w-full flex flex-col">

          <div className="flex items-center gap-2">
          <input
          checked={data.checked}
          onChange={onChangeHandler}
            name="checked"
            type="checkbox"
            className="checkbox checkbox-secondary checkbox-xs 2xs:checkbox-sm shrink-0"
          />

          <span className="text-zinc-300 text-xs 2xs:text-sm">
            accept T&C
          </span>

          </div>

          {
            errors.checked &&
           <div className="w-full flex py-1.5">
            <span className="text-pink-600 font-normal pl-5 text-xs">{errors.checked}</span>
          </div>
          }

        </div>

        {/* Submit button */}
        <div className="w-full">

          <button
            type="submit"
            className="w-full primary-bg-gradient p-2.5 2xs:p-3 sm:p-3.5 border-0 rounded-lg 2xs:rounded-xl cursor-pointer font-bold uppercase text-xs 2xs:text-sm sm:text-base text-zinc-100 hover:text-zinc-200 transition-all duration-300"
          >
          {
            isLoading ?
            <>
              <span className="loading loading-spinner loading-sm"></span>
              <span>submitting...</span>
            </> :

            'Submit'
          }
          </button>

        </div>

      </form>

    </div>
  );
};

export default ContactForm;
