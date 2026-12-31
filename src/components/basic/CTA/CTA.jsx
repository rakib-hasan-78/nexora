import React from 'react';
import { IoArrowForward } from "react-icons/io5";
import { GoAlert } from "react-icons/go";
import useErrors from '../../../CustomHooks/useErrors/useErrors';
import useDataPicker from '../../../CustomHooks/useDataPicker/useDataPicker';
import validator from './../../../validation/validator/validator';
import { toast } from 'react-toastify';
import useNewsListing from '../../../CustomHooks/useNewsListing/useNewsListing';
import ProtectedAction from '../../ProtectedAction/ProtectedAction';
const CTA = () => {
    // custom hook for loading
    const {isLoading, setIsLoading} = useNewsListing()
    // validation for error handling hook
    const {
        errors,
        setErrors, 
        errorHandler,
        cleanErrorHandler,
        restErrorHandler
    } = useErrors({email:''});
    // data picking hook
    const [data, ,dataHandler, reset] = useDataPicker({email:''});
    // submitting handler 
    const onChangeHandler =(e)=>{
        // getting value from the field
        const {name, value} = e.target;
        // handling data
        dataHandler(name, value);
        // checking validation
        if(name==='email') {
            if (!value.trim()) {
                return cleanErrorHandler(name);
            }
            // validation 
            const result = validator(null, name==='email' ? value : data.email, null, null);
            
            const validation = result[name];
            // conditional validation check

            if (validation.success) {
                cleanErrorHandler(name)
            } else {
                errorHandler(name, validation.error)
            }
            
        }

    };
    // submit  handler 
    const onSubmitHandler =(e)=>{
        // stop reloading
        e.preventDefault();
        // validation 
        const result = validator(null, data.email, null);
        // error object 
        const newError ={
            email: result.email.success ?
            ''
            : 
            result.email.error
        }
        setErrors(newError);
        
        const isValid = Object.values(newError).every(error=>
            error ===''
        );
        if(!isValid) return;
        setIsLoading(true)

        const submittingEmail ={
            email: data.email
        }
        restErrorHandler({email:''})
        
        setTimeout(()=>{
            toast.success(`email submitted completed!`,{
                position:'top-center',
            })
            console.log(submittingEmail);
            reset();
            setIsLoading(false)
        },[500])



    };

    return (
        <div className='w-full flex 3xs:flex-col lg:flex-row flex-wrap items-center justify-between py-8'>
            <div className='3xs:w-full lg:w-5/12 flex items-center justify-start py-7'>
                <h3 className='font-bold 3xs:text-3xl lg:text-5xl text-slate-300 lg:pt-6'>newsletter</h3>
            </div>
            <div className='3xs:w-full  lg:w-5/12 border-amber-50 lg:py-6 flex flex-col space-y-2.5'>
                <h4 className='text-slate-200 3xs:text-xs lg:text-base'>subscribe to newsletter</h4>
                <ProtectedAction>
                <form
                onSubmit={onSubmitHandler}
                 action="#">
                    <div className={`w-full border ${errors.email ? 'border-pink-600 border-2':'bg-white'} bg-slate-200 rounded-full flex items-center justify-between lg:px-1`}>
                    <input
                    name='email'
                    value={data.email}
                    onChange={onChangeHandler} 
                    className={`3xs:w-11/12 lg:w-10/12 p-3 border-none outline-none focus:outline-none focus:ring-0 text-primary/50 placeholder-primary/35 font-light`} 
                    type="email"
                    placeholder='your email here'
                     />
                    <button 
                    className='bg-linear-to-tl from-zinc-800 via-gray-700 to-slate-800 rounded-full border btn-circle p-3.5 text-slate-200 cursor-pointer'
                    type='submit'>
                    {
                        isLoading ? 
                        <>
                        <span className="loading loading-spinner loading-sm"></span>
                        </> 
                        :
                         <IoArrowForward />

                    }
                    </button>
                    </div>
                </form>
                </ProtectedAction>
                {
                    errors.email &&

                    <div className='flex items-center space-x-1.5 text-sm font-semibold italic text-pink-600 lowercase pl-3.5'>
                    <GoAlert />
                    <span>{errors.email}</span>
                    </div>

                }
            </div>
            <div className='w-full border-t rounded-full border-slate-500/70 mt-6'>
            </div>
        </div>
    );
};

export default CTA;