
import nameValidation from './../nameValidation/nameValidation';
import emailValidation from './../emailValidation/emailValidation';
import passwordValidation from './../passwordValidation/passwordValidation';

const validator = (name = null, email = null, password = null) => {

    return {
        ...(
            name!==null && {
                name: nameValidation(name)
            }
        ),
        ...(
            email!==null && {
                email: emailValidation(email)
            }
        ),

        ...(password !== null && {
            password: passwordValidation(password)
        })
    };
};

export default validator;
