const emailValidation=(email)=>{
    const value = email.trim().toLowerCase();
    // userName regex
    const usernameRegex = '/^[a-zA-Z][a-zA-Z0-9._+-]*@$/';
    const usernameStructureRegex = '/^[a-zA-Z][a-zA-Z0-9._+-]*$/';
    const parts = value.split('@');
    const [username, domain] = parts;
    // if the value is empty
    if(!value)
    return {
        success:false,
        error: `please enter your valid email address!`
    }

    // if @ is missing

    if(!value.includes('@'))
        return {
            success:false,
            error:'@ is missing!'
        }

    //  userName checker 

    if(!usernameRegex.test(username))
        return {
            success:false,
            error:`username must not have an '@'!`
        }
    // username pattern
    
    if(!usernameStructureRegex.test(username))
        return{
            success:false,
            error:`only - . numbers can use in username!`
        }

    

}

export {emailValidation}