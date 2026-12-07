const nameValidation =(name)=>{
    // name value
    const value = name.trim().toLowerCase();
    // number regex
    const numberRegex = /[0-9]/;

    // letter regex
    const nameRegex = /^[a-zA-Z .]+$/;

    if(!value) return {
        success:false,
        error:'please enter your name!'
    }
    // name length
    if(value.length<3) return{
        success:false,
        error:'name will contain at least 3 characters!'
    }

    // if there is number

    if(numberRegex.test(value))
        return{
            success: false,
            error:'name must not contain any numbers(0-9)!'
        }

    if(!nameRegex.test(value)) 
        
        return{
        success:false,
        error:'only space and dot(.) are allowed in names!'
    }

    return {
        success:true,
        error:''
    }

}

export default nameValidation;