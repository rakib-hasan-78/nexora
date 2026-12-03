import React from "react";
import { FaShareAlt, FaBookmark, FaBookOpen, FaTrashAlt } from "react-icons/fa";
import demoImage from '../../../assets/defaultNews.jpg';

const NewsActivityCard = ({
  image,
  title,
  type,
  count = 0,
  onRemove,
}) => {

  const activity = {
    shared: {
      label: "times shared",
      icon: <FaShareAlt />,
      color: "text-indigo-600",
    },
    saved: {
      label: "Saved",
      icon: <FaBookmark />,
      color: "text-amber-600",
    },
    read: {
      label: "times read",
      icon: <FaBookOpen />,
      color: "text-teal-600",
    },
  };

  const currentActivity = activity[type];

  return (
    <div className="w-6/12 flex items-center gap-3 p-3 rounded-xl bg-white/30 backdrop-blur-xl border border-white/40 shadow-md transition-all duration-300 hover:bg-white/40 hover:shadow-lg">
      {/* News image */}
      <div className="w-16 h-16 2xs:w-20 2xs:h-20 shrink-0 overflow-hidden rounded-lg">
        <img
          src={image}
          onError={(event)=>event.currentTarget.src = demoImage}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>

      {/* News information */}
      <div className="flex-1 min-w-0 flex flex-col gap-2">
        <h3 className="font-semibold text-sm 2xs:text-base text-slate-800 line-clamp-2">
          {title}
        </h3>

        {currentActivity && (
          <div
            className={`flex items-center gap-1.5 text-xs 2xs:text-sm font-medium ${currentActivity.color}`}
          >
            {currentActivity.icon}

            <span>
              {type === "saved"
                ? currentActivity.label
                : `${count} ${currentActivity.label}`}
            </span>
          </div>
        )}
      </div>

      {/* Remove button */}
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${title}`}
        className="shrink-0 p-2 rounded-lg text-red-500 hover:bg-red-50 active:scale-95 transition-all duration-200 cursor-pointer"
      >
        <FaTrashAlt />
      </button>
    </div>
  );
};

export default NewsActivityCard;