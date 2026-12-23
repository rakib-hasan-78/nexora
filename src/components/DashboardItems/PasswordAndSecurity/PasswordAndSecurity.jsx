
import React from "react";
import { FaLock } from "react-icons/fa";
import { useAuth } from "../../../contexts/AuthContext/AuthContext";

const PasswordAndSecurity = () => {
  const {currentUser} = useAuth();
  return (
            
    <div className="scroll-mt-6
            p-4 2xs:p-6 sm:p-8
            rounded-2xl
            bg-white/30 backdrop-blur-xl
            border border-white/40
            shadow-xl
            flex flex-col gap-6">
      {["Current Password","New Password", "Confirm New Password"].map((label) => (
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
      ))}

      {/* Change Password */}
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
    </div>
  );
};

export default PasswordAndSecurity;
