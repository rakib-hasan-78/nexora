import React from 'react';
import { useLocation, useNavigate } from 'react-router';
import { useAuth } from '../../contexts/AuthContext/AuthContext';

const ProtectedAction = ({ children }) => {

    const {currentUser, authLoading} = useAuth(),
          location = useLocation(),
          navigate = useNavigate(); 

    const isForm = children.type === 'form',
          eventType = isForm ? 'onSubmit' : 'onClick',
          regularHandler = children.props[eventType];

    const actionHandler = e =>{
        e.preventDefault();
        if (authLoading) return;
        if (!currentUser.email) {
            navigate('/auth/login',{
                state: {from:location.pathname},
                replace:true, 
            })
            return;
        }
        regularHandler?.(e);
    }
    return React.cloneElement(children, {
        [eventType] : actionHandler,
        ...(isForm ? {} : {
            disabled: children.props.disabled || authLoading
        })
    })
};

export default ProtectedAction;