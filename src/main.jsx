import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { RouterProvider } from 'react-router';
import router from './router/router';
import CustomData from './CustomHooks/CustomData/CustomData';
import { ToastContainer } from 'react-toastify';
import AuthContext from './contexts/AuthContext/AuthContext';

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <AuthContext>
  <CustomData>
    <RouterProvider router={router}/>
    <ToastContainer/>   
  </CustomData>
  </AuthContext>
  </StrictMode>
);


