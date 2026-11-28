import React from 'react';
import {  useNavigate, useRouteError } from "react-router";
const ErrorPage = () => {
      const error = useRouteError();
      const prevNavigate = useNavigate();

  const errorMessage =
    error?.statusText ||
    error?.message ||
    "Something went wrong. Please try again.";

  const statusCode = error?.status || 500;

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-base-200 px-4 py-10">

      <div className="card bg-base-100 shadow-xl w-full max-w-md">

        <div className="card-body items-center text-center py-10">

          {/* Error Icon */}
          <div className="w-20 h-20 rounded-full bg-error/10 flex items-center justify-center mb-3">
            <span className="text-5xl text-error font-bold">
              !
            </span>
          </div>

          {/* Error Status */}
          <h2 className="text-5xl font-extrabold text-error">
            {statusCode}
          </h2>

          {/* Error Heading */}
          <h1 className="text-2xl font-bold text-base-content">
            Oops! Something went wrong.
          </h1>

          {/* Error Message */}
          <p className="text-base-content/70 mt-3">
            {errorMessage}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mt-6">

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn btn-primary"
            >
              Try Again
            </button>

            <button
            onClick={()=>prevNavigate(-1)}
            className="btn btn-outline">
              Back to Home
            </button>

          </div>

        </div>
      </div>
    </div>
  );
};

export default ErrorPage;