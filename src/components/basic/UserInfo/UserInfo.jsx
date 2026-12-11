
import React from "react";
import { useAuth } from "../../../contexts/AuthContext/AuthContext";
import { useNavigate } from "react-router";

const UserInfo = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const userName =
    currentUser?.displayName?.split(' ')[0] || 'User';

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
              onClick={() =>navigate('/auth/dashboard')}
              className="justify-between"
            >
              Dashboard
            </a>
          </li>

          <li>
            <a>Settings</a>
          </li>

          <li>
            <a>Logout</a>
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
