import React from "react";
import { FaEnvelope } from "react-icons/fa";
import { MdErrorOutline } from "react-icons/md";
import { toast } from "react-toastify";

import useDataPicker from "../../../CustomHooks/useDataPicker/useDataPicker";
import useErrors from "../../../CustomHooks/useErrors/useErrors";
import useNewsListing from "../../../CustomHooks/useNewsListing/useNewsListing";
import { useAuth } from "../../../contexts/AuthContext/AuthContext";
import validator from "../../../validation/validator/validator";
import { useNavigate } from "react-router";

const CurrentEmailChange = () => {
  const navigate = useNavigate();
  // custom auth hook
  const { currentUser, emailUpdateHandler, logOutHandler } = useAuth();

  // hook for data intercept
  const [data, , dataHandler, reset] = useDataPicker({
    email: "",
  });

  // custom error hook
  const {
    errors,
    setErrors,
    errorHandler,
    cleanErrorHandler,
    restErrorHandler,
  } = useErrors({ email: "" });

  // custom loading hook
  const { isLoading, setIsLoading } = useNewsListing();

  // data grabbing handler
  
  const changeHandler = (e) => {
    const { name, value } = e.target;

    dataHandler(name, value);

    if (name === "email") {
      if (!value.trim()) {
        return cleanErrorHandler(name);
      }

      const validations = validator(null, value, null, null);

      // checking whether the user entered their current email
      if (
        currentUser?.email?.trim().toLowerCase() ===
        value.trim().toLowerCase()
      ) {
        return setErrors((prev) => ({
          ...prev,
          [name]: "You're currently using this email, try another!",
        }));
      }

      // accessing validation errors
      const result = validations[name];

      if (result.success) {
        return cleanErrorHandler(name);
      }

      return errorHandler(name, result.error);
    }
  };

  // action handler
  const updateEmailHandler = (e) => {
    e.preventDefault();

    // rehandling errors
    const result = validator(null, data.email, null, null);

    // checking for the current email
    const isSameEmail =
      currentUser?.email?.trim().toLowerCase() ===
      data.email.trim().toLowerCase();

    const newError = {
      email: isSameEmail
        ? "You're currently using this email, try another!"
        : result.email.success
          ? ""
          : result.email.error,
    };

    setErrors(newError);

    const isValid = Object.values(newError).every(
      (error) => error === ""
    );

    if (!isValid) return;

    // if isValid is true
    setIsLoading(true);

    emailUpdateHandler(data.email)
      .then((response) => {
        if (response.success) {
          toast.success(
            "Verification email sent! Please check your new email address.",
            {
              position: "top-center",
            }
          );

          reset();
          restErrorHandler();
          logOutHandler();
          navigate('/');
          return;
        }

        // checking Firebase authentication freshness
        if (response.code === "auth/requires-recent-login") {
          toast.error(
            "Please sign in again before changing your email.",
            {
              position: "top-center",
            }
          );
          logOutHandler();
          navigate('/')
          return;
        }

        // handling other Firebase errors
        toast.error(response.message || response.error, {
          position: "top-center",
        });
      })
      .catch((error) => {
        toast.error(error.message, {
          position: "top-center",
        });
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <div
      className="scroll-mt-6
        p-4 2xs:p-6 sm:p-8
        rounded-2xl
        bg-white/30 backdrop-blur-xl
        border border-white/40
        shadow-xl
        flex flex-col gap-6"
    >
      {/* Current Email */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold text-slate-700">
          Current Email
        </label>

        <input
          value={currentUser?.email || ""}
          disabled
          type="email"
          placeholder="Current email address"
          className="
            w-full px-4 py-3
            rounded-lg bg-white/70
            border border-slate-300
            outline-none
            focus:border-blue-500
            text-black/30
            italic
            cursor-not-allowed
          "
        />
      </div>

      {/* New Email */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold text-slate-700">
          Updated Email
        </label>

        <input
          onChange={changeHandler}
          value={data.email}
          name="email"
          type="email"
          placeholder="Enter your new email"
          className={`
            w-full px-4 py-3
            rounded-lg bg-white/70
            border border-slate-300
            outline-none
            ${
              errors.email
                ? "focus:border-pink-500"
                : "focus:border-blue-500"
            }
          `}
        />

        {errors.email && (
          <div className="w-full flex flex-row items-center space-x-1.5 pl-1 text-pink-500">
            <MdErrorOutline />
            <span className="text-[10px]">
              {errors.email}
            </span>
          </div>
        )}
      </div>

      {/* Update Email */}
      <div className="flex justify-end">
        <button
          onClick={updateEmailHandler}
          type="button"
          disabled={!data.email.trim() || !!errors.email || isLoading}
          className={`
            flex items-center gap-2
            px-5 py-3 rounded-lg
            ${
              !data.email.trim() || errors.email || isLoading
                ? "bg-zinc-600 text-zinc-300 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
            }
            transition-colors
            font-medium text-sm
            
          `}
        >
          {isLoading ? (
            <>
              <span className="loading loading-spinner loading-sm"></span>
              <span>Updating...</span>
            </>
          ) : (
            <>
              <FaEnvelope />
              Update Email
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default CurrentEmailChange;