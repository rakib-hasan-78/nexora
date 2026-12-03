
import React from "react";
import { FiRefreshCw } from "react-icons/fi";
import noNewsGif from "../../../assets/NoNews.gif";
import { useNavigate } from "react-router";


const NoNews = ({
  title = "No News Found!",
  message = "Looks like there are no news articles right now.",
  description = "Please check back later!",
  onRefresh = false
}) => {
    const navigate = useNavigate();
  return (
    <section className="w-full min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-10">

      {/* GIF Illustration */}
      <div className="w-full max-w-[350px]">
        <img
          src={noNewsGif}
          alt="No news available"
          className="w-full h-auto object-contain"
          loading="lazy"
        />
      </div>

      {/* Message */}
      <div className="mt-5 space-y-3 max-w-lg">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-800">
          {title}
        </h2>

        <p className="text-sm sm:text-base text-slate-600">
          {message}
        </p>

        <p className="text-sm text-slate-500">
          {description}
        </p>
      </div>

      {/* Refresh */}
      {onRefresh && (
        <button
          onClick={()=>navigate('/all-news')}
          type="button"
          className="mt-7 flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-blue-700 hover:shadow-lg active:scale-95 cursor-pointer"
        >
          <FiRefreshCw />
          Add Some Content
        </button>
      )}

    </section>
  );
};

export default NoNews;
