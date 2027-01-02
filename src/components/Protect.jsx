import React from 'react';
import { useAuth } from '../contexts/AuthContext/AuthContext';
import { useLocation, useNavigate } from 'react-router';

const Protect = ({children}) => {
    const {currentUser, authLoading} = useAuth(),
    navigate = useNavigate(),
    location = useLocation();

    const isForm = children.type ==='form',
    evenType = isForm ? 'onSubmit' : 'onClick',
    originalHandler = children.props[evenType];
    
    const actionHandler =e=>{
        e.preventDefault();
        if (authLoading) return;
        if (!currentUser.email) {
            navigate('/auth/login',{
                state:{from:location.pathname},
                replace:true,
            })
            return
        }
        originalHandler?.(e);
    }
    return React.cloneElement(children,{
        [evenType]: actionHandler,
        ...(isForm ? {} :{
            disabled: children.props.disabled || authLoading  
        })
    })
};

export default Protect;