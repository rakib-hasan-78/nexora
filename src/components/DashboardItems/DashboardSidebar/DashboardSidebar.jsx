
import React from "react";
import { Link, useNavigate, } from "react-router";

import {
  FaHome,
  FaBookmark,
  FaShareAlt,
  FaBookOpen,
  FaCog,
  FaSignOutAlt,
  FaUserEdit,
  FaNewspaper,
  FaMicrochip,
  FaHeartbeat,
  FaFutbol,
  FaEnvelope,
} from "react-icons/fa";

import demo from "../../../assets/noNews.gif";
import { useAuth } from "../../../contexts/AuthContext/AuthContext";

const DashboardSidebar = () => {
  const{currentUser} = useAuth()
  const navigate = useNavigate();
  const navigation = [
    {
      name: "Overview",
      icon: <FaHome />,
      target: "#highlights",
    },
    {
      name: "Saved News",
      icon: <FaBookmark />,
      target: "#saved-news",
    },
    {
      name: "Shared News",
      icon: <FaShareAlt />,
      target: "#shared-news",
    },
    {
      name: "Read News",
      icon: <FaBookOpen />,
      target: "#read-news",
    },
  ];

  return (
    <aside className="
      hidden lg:flex
      flex-col
      w-60 xl:w-64
      shrink-0
      sticky top-5
      self-start
      h-[calc(100vh-2.5rem)]
      overflow-y-auto
      p-4
      rounded-2xl
      bg-white/30
      backdrop-blur-xl
      border border-white/30
      shadow-xl
    ">

      {/* User profile */}
      <div className="
        flex flex-col items-center
        gap-3
        pb-6
        border-b border-white/40
      ">

        <div className={`
          w-20 h-20
          rounded-full
          overflow-hidden
          border-4
          ${currentUser?.photoURL ?
          ' border-blue-500'
          :
          ''
          }
          shadow-lg
        `}>
          <img
            src={currentUser?.photoURL|| demo}
            alt="User profile"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="text-center min-w-0 w-full">
          <h2 className="
            font-bold text-lg
            text-slate-800
            truncate
          ">
            {currentUser?.displayName|| "user name"}
          </h2>

          <p className="
            text-sm text-slate-500
            truncate
          ">
            @{(currentUser?.displayName)?.split(' ')[0]|| "username"}
          </p>
        </div>

        <button
        onClick={()=>navigate('/auth/settings#profile')}
          type="button"
          className="
            flex items-center justify-center
            gap-2
            w-full
            py-2 px-3
            rounded-lg
            text-sm font-medium
            text-blue-600
            bg-blue-50
            hover:bg-blue-100
            transition-colors
          "
        >
          <FaUserEdit />
          Edit Profile
        </button>
      </div>

      {/* Dashboard navigation */}
      <nav className="flex flex-col gap-2 py-6">

        <p className="
          px-3 mb-2
          text-xs font-bold
          uppercase tracking-wider
          text-slate-400
        ">
          Dashboard
        </p>

        {navigation.map((item, index) => (
          <a
            key={item.name}
            href={item.target}
            className={`
              flex items-center
              gap-3
              px-3 py-3
              rounded-xl
              font-medium
              text-sm
              transition-all duration-200
              ${
                index === 0
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-slate-700 hover:bg-blue-50 hover:text-blue-600"
              }
            `}
          >
            <span className="text-lg">
              {item.icon}
            </span>

            <span>{item.name}</span>
          </a>
        ))}
      </nav>

      {/* Website navigation */}
      <div className="
        pt-4
        border-t border-white/40
        flex flex-col gap-2
      ">

        <p className="
          px-3 mb-2
          text-xs font-bold
          uppercase tracking-wider
          text-slate-400
        ">
          Explore Nexora
        </p>

        <Link
          to="/"
          className="
            flex items-center gap-3
            px-3 py-3
            rounded-xl
            text-sm font-medium
            text-slate-700
            hover:bg-blue-50
            hover:text-blue-600
            transition-colors
          "
        >
          <FaHome className="text-lg" />
          Home
        </Link>

        <Link
          to="/all-news"
          className="
            flex items-center gap-3
            px-3 py-3
            rounded-xl
            text-sm font-medium
            text-slate-700
            hover:bg-blue-50
            hover:text-blue-600
            transition-colors
          "
        >
          <FaNewspaper className="text-lg" />
          All News
        </Link>

        <Link
          to="/tech&sci"
          className="
            flex items-center gap-3
            px-3 py-3
            rounded-xl
            text-sm font-medium
            text-slate-700
            hover:bg-blue-50
            hover:text-blue-600
            transition-colors
          "
        >
          <FaMicrochip className="text-lg" />
          Tech & Science
        </Link>

        <Link
          to="/well-being"
          className="
            flex items-center gap-3
            px-3 py-3
            rounded-xl
            text-sm font-medium
            text-slate-700
            hover:bg-blue-50
            hover:text-blue-600
            transition-colors
          "
        >
          <FaHeartbeat className="text-lg" />
          Well-Being
        </Link>

        <Link
          to="/sports"
          className="
            flex items-center gap-3
            px-3 py-3
            rounded-xl
            text-sm font-medium
            text-slate-700
            hover:bg-blue-50
            hover:text-blue-600
            transition-colors
          "
        >
          <FaFutbol className="text-lg" />
          Sports
        </Link>

        <Link
          to="/contact"
          className="
            flex items-center gap-3
            px-3 py-3
            rounded-xl
            text-sm font-medium
            text-slate-700
            hover:bg-blue-50
            hover:text-blue-600
            transition-colors
          "
        >
          <FaEnvelope className="text-lg" />
          Contact
        </Link>
      </div>

      {/* Settings and logout */}
      <div className="
        mt-auto pt-4
        border-t border-white/40
        flex flex-col gap-2
      ">

        <Link
          to="/auth/settings"
          className="
            flex items-center gap-3
            px-3 py-3
            rounded-xl
            text-sm font-medium
            text-slate-700
            hover:bg-blue-50
            hover:text-blue-600
            transition-colors
          "
        >
          <FaCog className="text-lg" />
          Settings
        </Link>

        <button
          type="button"
          className="
            flex items-center gap-3
            px-3 py-3
            rounded-xl
            text-sm font-medium
            text-red-500
            hover:bg-red-50
            transition-colors
          "
        >
          <FaSignOutAlt className="text-lg" />
          Logout
        </button>
      </div>

    </aside>
  );
};

export default DashboardSidebar;
