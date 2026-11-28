import React from 'react';
import defaultUserImage from '../../../assets/user.png';
import { Link } from 'react-router';
const AuthenticationNav = () => {
    return (
        <div className='max-w-full flex items-center 3xs:space-x-2 lg:space-x-6'>
            {
                <img
                className='3xs:w-2/8 lg:w-7/8 h-full'
                 src={defaultUserImage} alt="user-img" />
            }
            {
                <Link
                to={`/auth/login`}
                className='link-btn primary-bg-gradient'
                >
                login
                </Link>
            }
        </div>
    );
};

export default AuthenticationNav;