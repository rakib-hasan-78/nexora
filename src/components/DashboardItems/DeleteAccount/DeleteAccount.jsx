
import React from "react";
import { FaTrashAlt } from "react-icons/fa";

const DeleteAccount = () => {
  return (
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
  );
};

export default DeleteAccount;
