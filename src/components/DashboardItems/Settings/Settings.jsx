import React, { useState } from "react";

import {
  FaCamera,
  FaUser,
  FaEnvelope,
  FaLock,
  FaTrashAlt,
  FaSave,
  FaExclamationTriangle,
} from "react-icons/fa";
import { toast } from "react-toastify";
import { useAuth } from "../../../contexts/AuthContext/AuthContext";
import useDataPicker from "../../../CustomHooks/useDataPicker/useDataPicker";
import useErrors from "../../../CustomHooks/useErrors/useErrors";
import useNewsListing from "../../../CustomHooks/useNewsListing/useNewsListing";
import validator from "./../../../validation/validator/validator";
import ProfilePictureChange from './../ProfilePictureChange/ProfilePictureChange';

const Settings = () => {
  const { currentUser, updateUserPhotoHandler, imageUploadHandler } = useAuth();
  const [data, , dataHandler, reset] = useDataPicker({ file: null });
  const {
    errors,
    setErrors,
    errorHandler,
    cleanErrorHandler,
    restErrorHandler,
  } = useErrors({ file: "" });

  const { isLoading, setIsLoading } = useNewsListing();
  // Profile image preview
  const [imagePreview, setImagePreview] = useState(currentUser?.photoURL || "");

  // grabbing image file
  const imageChangeHandler = (e) => {
    const { name, files } = e.target;
    const file = files[0];
    if (!file) return;
    const validations = validator(null, null, null, file);
    const result = validations[name];
    if (!result.success) {
      errorHandler(file, result.error);
      dataHandler("file", null);
      e.target.value = "";
      toast.error(result.error);
      return;
    }
    dataHandler("file", file);
    cleanErrorHandler("file");
    const filePreview = URL.createObjectURL(file);
    setImagePreview(filePreview);
  };

  return (
    <div className="w-full min-h-screen">
      <div
        className="
          w-full max-w-4xl mx-auto
          flex flex-col gap-8
        "
      >
        {/* Page heading */}
        <div>
          <h1
            className="
              text-2xl 2xs:text-3xl sm:text-4xl
              font-bold text-slate-800
            "
          >
            Account Settings
          </h1>

          <p className="mt-2 text-sm sm:text-base text-slate-500">
            Manage your profile and account preferences.
          </p>
        </div>

        {/* Profile settings */}
        <section
          id="profile"
          className="
            scroll-mt-6
            p-4 2xs:p-6 sm:p-8
            rounded-2xl
            bg-white/30 backdrop-blur-xl
            border border-white/40
            shadow-xl
            flex flex-col gap-6
          "
        >
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Profile Settings
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Manage your profile picture and personal information.
            </p>
          </div>

          {/* Profile Picture */}
          <div
            className="
    flex flex-col 2xs:flex-row
    items-center gap-5
  "
          >
            {/* Image Preview */}
            <div
              className="
      w-24 h-24 rounded-full
      bg-slate-200
      border-4 border-blue-500
      flex items-center justify-center
      overflow-hidden shrink-0
    "
            >
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Profile preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <FaUser className="text-4xl text-slate-400" />
              )}
            </div>

            <div
              className="
      flex flex-col gap-3
      items-center 2xs:items-start
    "
            >
              <div>
                <h3 className="font-semibold text-slate-700">
                  Profile Picture
                </h3>

                <p className="text-sm text-slate-500">
                  Choose a new picture for your profile.
                </p>
              </div>

              {/* Image Selection */}
              <label
                className="
        cursor-pointer
        flex items-center gap-2
        px-4 py-2
        rounded-lg
        bg-blue-600 text-white
        hover:bg-blue-700
        transition-colors
        text-sm font-medium
      "
              >
                <FaCamera />
                Choose Picture
                <input
                  name="file"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={imageChangeHandler}
                />
              </label>

              {errors.file && (
                <p className="text-sm text-red-500">{errors.file}</p>
              )}

              {/* Upload Button */}
              <button
                type="button"
                onClick={""}
                disabled={""}
                className="
        flex items-center gap-2
        px-5 py-2.5
        rounded-lg
        bg-slate-800 text-white
        hover:bg-slate-900
        disabled:opacity-50
        disabled:cursor-not-allowed
        transition-colors
        font-medium text-sm
      "
              >
                <FaSave />
                {/* {isLoading ? "Uploading..." : "Update Picture"} */}
              </button>
            </div>
          </div>

          <div className="border-t border-slate-200/70" />

          {/* Full Name */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-slate-700">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your full name"
              className="
                w-full px-4 py-3
                rounded-lg
                bg-white/70
                border border-slate-300
                outline-none
                focus:border-blue-500
                focus:ring-2 focus:ring-blue-100
              "
            />
          </div>

          {/* Username */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-slate-700">
              Username
            </label>

            <input
              type="text"
              placeholder="Enter your username"
              className="
                w-full px-4 py-3
                rounded-lg
                bg-white/70
                border border-slate-300
                outline-none
                focus:border-blue-500
                focus:ring-2 focus:ring-blue-100
              "
            />
          </div>

          {/* Update Personal Information */}
          <div className="flex justify-end">
            <button
              type="button"
              className="
                flex items-center gap-2
                px-5 py-3
                rounded-lg
                bg-blue-600 text-white
                hover:bg-blue-700
                transition-colors
                font-medium text-sm
              "
            >
              <FaSave />
              Update Information
            </button>
          </div>
        </section>

        {/* Email settings */}
        <section
          id="email"
          className="
            scroll-mt-6
            p-4 2xs:p-6 sm:p-8
            rounded-2xl
            bg-white/30 backdrop-blur-xl
            border border-white/40
            shadow-xl
            flex flex-col gap-5
          "
        >
          <div>
            <h2 className="text-xl font-bold text-slate-800">Email Address</h2>

            <p className="text-sm text-slate-500 mt-1">
              Change the email address associated with your account.
            </p>
          </div>

          {/* Current Email */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-slate-700">
              Current Email
            </label>

            <input
              type="email"
              placeholder="Current email address"
              className="
                w-full px-4 py-3
                rounded-lg bg-white/70
                border border-slate-300
                outline-none
                focus:border-blue-500
              "
            />
          </div>

          {/* New Email */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-slate-700">
              New Email
            </label>

            <input
              type="email"
              placeholder="Enter your new email"
              className="
                w-full px-4 py-3
                rounded-lg bg-white/70
                border border-slate-300
                outline-none
                focus:border-blue-500
              "
            />
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              className="
                flex items-center gap-2
                px-5 py-3 rounded-lg
                bg-blue-600 text-white
                hover:bg-blue-700
                transition-colors
                font-medium text-sm
              "
            >
              <FaEnvelope />
              Update Email
            </button>
          </div>
        </section>

        {/* Password settings */}
        <section
          id="password"
          className="
            scroll-mt-6
            p-4 2xs:p-6 sm:p-8
            rounded-2xl
            bg-white/30 backdrop-blur-xl
            border border-white/40
            shadow-xl
            flex flex-col gap-5
          "
        >
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Password & Security
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Keep your account secure with a strong password.
            </p>
          </div>

          {["Current Password", "New Password", "Confirm New Password"].map(
            (label) => (
              <div key={label} className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700">
                  {label}
                </label>

                <input
                  type="password"
                  placeholder={label}
                  className="
                  w-full px-4 py-3
                  rounded-lg bg-white/70
                  border border-slate-300
                  outline-none
                  focus:border-blue-500
                "
                />
              </div>
            ),
          )}

          <div className="flex justify-end">
            <button
              type="button"
              className="
                flex items-center gap-2
                px-5 py-3 rounded-lg
                bg-blue-600 text-white
                hover:bg-blue-700
                transition-colors
                font-medium text-sm
              "
            >
              <FaLock />
              Change Password
            </button>
          </div>
        </section>

        {/* Delete account */}
        <section
          id="delete-account"
          className="
            scroll-mt-6
            p-4 2xs:p-6 sm:p-8
            rounded-2xl
            bg-red-50/70
            backdrop-blur-xl
            border border-red-200
            shadow-xl
            flex flex-col gap-4
          "
        >
          <div className="flex items-center gap-3">
            <FaExclamationTriangle className="text-red-600 text-xl" />

            <h2 className="text-xl font-bold text-red-700">Delete Account</h2>
          </div>

          <p className="text-sm text-red-700 leading-relaxed">
            Deleting your account is permanent. Your account and associated data
            may be permanently removed. This action cannot be undone.
          </p>

          <div>
            <button
              type="button"
              className="
                flex items-center gap-2
                px-5 py-3
                rounded-lg
                bg-red-600 text-white
                hover:bg-red-700
                transition-colors
                font-medium text-sm
              "
            >
              <FaTrashAlt />
              Delete My Account
            </button>
          </div>
        </section>
        <ProfilePictureChange />
      </div>
    </div>
  );
};

export default Settings;
