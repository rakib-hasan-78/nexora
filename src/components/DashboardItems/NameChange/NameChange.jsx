
import React from "react";
import { FaSave } from "react-icons/fa";

const NameChange = () => {
  return (
    <div className="scroll-mt-6
            p-4 2xs:p-6 sm:p-8
            rounded-2xl
            bg-white/30 backdrop-blur-xl
            border border-white/40
            shadow-xl
            flex flex-col gap-6">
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
    </div>
  );
};

export default NameChange;
