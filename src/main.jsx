import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { RouterProvider } from 'react-router';
import router from './router/router';
import CustomData from './CustomHooks/CustomData/CustomData';
import { ToastContainer } from 'react-toastify';

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <CustomData>
    <RouterProvider router={router}/>
    <ToastContainer/>   
  </CustomData>
  </StrictMode>
);


