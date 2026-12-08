
import nameValidation from './../nameValidation/nameValidation';
import emailValidation from './../emailValidation/emailValidation';
import passwordValidation from './../passwordValidation/passwordValidation';
import fileValidation from './../fileValidation/fileValidation';

const validator = (name = null, email = null, password = null, file=null) => {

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
        }),
        ...(file!== null && {
            file: fileValidation(file)
        })
    };
};

export default validator;
