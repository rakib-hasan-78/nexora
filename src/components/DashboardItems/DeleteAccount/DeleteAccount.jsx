import React, { useState } from "react";
import { FaTrashAlt } from "react-icons/fa";
import { useAuth } from "../../../contexts/AuthContext/AuthContext";
import useNewsListing from "../../../CustomHooks/useNewsListing/useNewsListing";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";
import useDataPicker from "../../../CustomHooks/useDataPicker/useDataPicker";

const DeleteAccount = () => {
  const [data, , dataHandler, reset] = useDataPicker({ password: "" });
  const { isLoading, setIsLoading } = useNewsListing();
  const { deleteUserHandler, currentUser } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    dataHandler(name, value);
  };

  // ** user name

  const userName = currentUser?.displayName?.split(" ")[0] || "user";

  const deleteHandler = () => {
    // loader started ...
    setIsLoading(true);
    // connect Firebase account deletion handler here.
    deleteUserHandler(data.password)
      .then((result) => {
        if (result.success) {
          toast.success(
            `Hey ${userName}! we feel sorry you deleted your account `,
            {
              position: "top-center",
            },
          );
          reset();
          navigate("/");
        } else {
          toast.error(
            result.error
              ?.replace("Firebase:", "")
              .replace("Error", "")
              .replace(/[()]/g, "")
              .replace("auth/", "")
              .replace("-", " "),
            {
              position: "top-center",
            },
          );
        }
      })

      .finally(() => {
        setIsLoading(false);
        setIsModalOpen(false);
        reset();
      });
  };

  return (
    <div>
      <button
        onClick={() => setIsModalOpen(true)}
        type="button"
        className={`
          flex items-center gap-2
          px-5 py-3
          rounded-lg
          transition-colors
          font-medium text-sm
          cursor-pointer
           bg-red-600 hover:bg-red-700 text-white
        `}
      >
        <FaTrashAlt />
        Delete My Account
      </button>

      {/* Confirmation Modal */}
      {isModalOpen && (
        <div
          className="
          fixed inset-0 z-50
          flex items-center justify-center
          
          p-4
        "
        >
          <div
            className="
            w-full max-w-md
            rounded-2xl
            bg-white
            shadow-2xl
            p-6
            flex flex-col gap-5
          "
          >
            <div className="flex flex-col items-center gap-3 text-center">
              <FaTrashAlt className="text-red-600 text-3xl" />

              <h2 className="text-xl font-bold text-slate-800">
                Are you sure?!
              </h2>

              <p className="text-sm text-slate-500">
                Are you sure you want to delete your account? This action cannot
                be undone.
              </p>
              <input
                type="password"
                name="password"
                value={data.password}
                onChange={onChangeHandler}
                placeholder="Enter your current password"
                className="
                w-full
                px-4 py-3
                rounded-lg
                border border-slate-300
                outline-none
              focus:border-red-500
                focus:ring-2 focus:ring-red-100
                text-sm
                "
              />
            </div>

            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="
                  px-5 py-2.5
                  rounded-lg
                  bg-slate-200 text-slate-700
                  hover:bg-slate-300
                  transition-colors
                  font-medium text-sm
                  cursor-pointer
                "
              >
                Cancel
              </button>
              <button
                disabled={isLoading || !data.password}
                type="button"
                onClick={deleteHandler}
                className={`
                  px-5 py-2.5
                  rounded-lg
                   text-white
                  
                  transition-colors
                  font-medium text-sm
                  
                  ${
                    isLoading || !data.password
                      ? " bg-red-300 text-red-100 cursor-not-allowed"
                      : " bg-red-600 hover:bg-red-700 text-white cursor-pointer"
                  }
                
                `}
              >
                {isLoading ? (
                  <>
                    <span className="loading loading-spinner loading-sm"></span>
                    <span> Deleting .....</span>
                  </>
                ) : (
                  <>Yes, Delete</>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeleteAccount;
