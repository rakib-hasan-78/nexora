import React from 'react';
import { useLocation, useNavigate } from 'react-router';
import { useAuth } from '../../contexts/AuthContext/AuthContext';

const ProtectedAction = ({ children }) => {
    
    const { currentUser, authLoading } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // checking target element
    const isForm = children.type === 'form';

    // determining event type
    const eventType = isForm ? 'onSubmit' : 'onClick';

    // getting original handler
    const originalHandler = children.props[eventType];

    // protected action handler
    const actionHandler = (e) => {
        e.preventDefault();

        if (authLoading) return;

        if (!currentUser?.email) {
            navigate('/auth/login', {
                state: { from: location.pathname },
                replace: true
            });
            return;
        }

        originalHandler?.(e);
    };

    return React.cloneElement(children, {
        [eventType]: actionHandler,
        ...(isForm ? {} : {
            disabled: children.props.disabled || authLoading
        })
    });
};

export default ProtectedAction;