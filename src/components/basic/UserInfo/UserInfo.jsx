import React from "react";
import { useAuth } from "../../../contexts/AuthContext/AuthContext";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

const UserInfo = () => {
  const navigate = useNavigate();
  const { currentUser, logOutHandler } = useAuth();

  const userName = currentUser?.displayName?.split(" ")[0] || "User";

  const userLogOutHandler = () => {
    logOutHandler().then(() => {
      toast.info(`${userName} logout successful!`, {
        position: "top-right",
      });
      navigate('/')
    })
    .catch((error) => {
        toast.error(error.message, {
            position:'top-right'
        })
    })
  };

  return (
    <div className="w-auto flex items-center space-x-2.5">
      <div className="dropdown dropdown-end">
        <div
          tabIndex={0}
          role="button"
          className="btn btn-ghost btn-circle avatar"
        >
          <div className="w-10 rounded-full">
            <img
              alt="User profile"
              src={
                currentUser?.photoURL ||
                "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              }
            />
          </div>
        </div>

        <ul
          tabIndex={-1}
          className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
        >
          <li>
            <a
              onClick={() => navigate("/auth/dashboard")}
              className="justify-between"
            >
              Dashboard
            </a>
          </li>

          <li>
            <a onClick={() => navigate("/auth/settings")}>Settings</a>
          </li>

          <li>
            <a onClick={userLogOutHandler}>Logout</a>
          </li>
        </ul>
      </div>

      {/* User Name */}
      <div className="text-xl">
        <span className="text-base">hello</span>{" "}
        <span className="uppercase font-bold italic text-pink-500">
          {userName}!
        </span>
      </div>
    </div>
  );
};

export default UserInfo;
