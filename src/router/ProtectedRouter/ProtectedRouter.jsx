import React from 'react';
import { Navigate, useLocation } from 'react-router';
import { useAuth } from '../../contexts/AuthContext/AuthContext';

const ProtectedRouter = ({children}) => {
const { currentUser, authLoading } = useAuth();
const location = useLocation();

if (authLoading) return <div>Loading...</div>;

if (currentUser?.email) return children;

return <Navigate state={{ from: location.pathname }} to="/auth/login" replace />;
};

export default ProtectedRouter;