import React from "react";

import {

  FaExclamationTriangle,
} from "react-icons/fa";

import ProfilePictureChange from './../ProfilePictureChange/ProfilePictureChange';
import NameChange from './../NameChange/NameChange';
import CurrentEmailChange from './../CurrentEmailChange/CurrentEmailChange';
import PasswordAndSecurity from './../PasswordAndSecurity/PasswordAndSecurity';
import DeleteAccount from './../DeleteAccount/DeleteAccount';
import ErrorBoundary from './../../basic/Error/ErrorBoundary/ErrorBoundary';
import CardErrorFallback from './../../basic/Error/CardErrorFallback/CardErrorFallback';
import { auth } from "../../../firebase/firebase.init";

const Settings = () => {

  const au = auth;
  console.log(au.currentUser);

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
          <ErrorBoundary>
          <ProfilePictureChange />
          </ErrorBoundary>

          <div className="border-t border-slate-200/70" />

          {/* Full Name */}
        <NameChange />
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

          {/* Current Email change*/}
          <ErrorBoundary fallback={ <CardErrorFallback/> }>
          <CurrentEmailChange />
          </ErrorBoundary>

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

          <PasswordAndSecurity />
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
          <DeleteAccount />
        </section>
      </div>
    </div>
  );
};


export default Settings;
