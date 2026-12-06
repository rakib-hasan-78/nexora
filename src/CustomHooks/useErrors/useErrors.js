import { useState } from "react";

const useErrors=(initialError={})=>{
    const [errors, setErrors] = useState(initialError);

    // error handlers

    const errorHandler =(field, error)=>{
        setErrors(prev=>({
            ...prev,
            [field] : error
        }))
    }

    // error cleaner 

    const cleanErrorHandler =(field)=>{
        setErrors(error=>({
            ...error,
            [field]:''
        }))
    }
    // reset error handler 
    const restErrorHandler =()=>{
        setErrors(initialError)
    }
    return{
        errors,
        setErrors, 
        errorHandler,
        cleanErrorHandler,
        restErrorHandler
    }
}

export default useErrors;

