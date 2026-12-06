
import nameValidation from './../nameValidation/nameValidation';
import emailValidation from './../emailValidation/emailValidation';
import passwordValidation from './../passwordValidation/passwordValidation';

const validator = (name, email, password) => {
    return {
        name: nameValidation(name),
        email: emailValidation(email),
        password: passwordValidation(password)
    };
};
export default validator;

geee kagvgcv
