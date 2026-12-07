
import nameValidation from './../nameValidation/nameValidation';
import emailValidation from './../emailValidation/emailValidation';
import passwordValidation from './../passwordValidation/passwordValidation';

const validator = (name = '', email = '', password = null) => {

    return {
        name: nameValidation(name),
        email: emailValidation(email),

        ...(password !== null && {
            password: passwordValidation(password)
        })
    };
};

export default validator;
