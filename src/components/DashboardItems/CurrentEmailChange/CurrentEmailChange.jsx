
import React from "react";
import { FaEnvelope } from "react-icons/fa";

const CurrentEmailChange = () => {
  return (
    <div className="scroll-mt-6
            p-4 2xs:p-6 sm:p-8
            rounded-2xl
            bg-white/30 backdrop-blur-xl
            border border-white/40
            shadow-xl
            flex flex-col gap-6">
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

      {/* Update Email */}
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
    </div>
  );
};

export default CurrentEmailChange;
