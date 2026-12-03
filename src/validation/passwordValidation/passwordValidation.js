const passwordValidation =(password)=>{
        // Lowercase letters
    const lowercaseRegex = /[a-z]/;

    // Uppercase letters
    const uppercaseRegex = /[A-Z]/;

    // Numbers
    const numberRegex = /[0-9]/;

    // Special characters
    const specialCharRegex = /[^a-zA-Z0-9 .]/;

    const value = password;
    // if password is empty
    if(!value) return{success:false, error:'please enter password!'}
    // password length
    if(value.length<6) return {success:false, error:'password will contain at least 6 characters'}

    // checking lowercase
    if(!lowercaseRegex.test(value)) return {success:false, error:'at least 1 lowercase letter needed!'}
    // checking uppercase 
    if(!uppercaseRegex.test(value)) return{success:false, error:'at least 1 uppercase letter needed!'}
    // checking number
    if(!numberRegex.test(value)) return {success:false, error:'at least 1 number needed!'}
    // special characters
    if(!specialCharRegex.test(value)) return{ success:false, error:'at least 1 special character needed!'}

    return {
        success:true,
        error:''
    }

}

export default passwordValidation;