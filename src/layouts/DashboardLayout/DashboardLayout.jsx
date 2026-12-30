import React, { lazy, Suspense } from "react";
import { FaHome, FaBookmark, FaShareAlt, FaBookOpen } from "react-icons/fa";

import demo from "../../assets/noNews.gif";

import DashboardSidebar from "../../components/DashboardItems/DashboardSidebar/DashboardSidebar";

import ErrorBoundary from "../../components/basic/Error/ErrorBoundary/ErrorBoundary";
import CardErrorFallback from "../../components/basic/Error/CardErrorFallback/CardErrorFallback";
import NewsCardSkeleton from "../../components/Skeletons/NewsCardSkeleton/NewsCardSkeleton";
import NoNews from "../../components/basic/NoNews/NoNews";

import { useNavigate } from "react-router";
import { useCustomData } from "../../CustomHooks/CustomData/CustomData";
import { useAuth } from "../../contexts/AuthContext/AuthContext";

const PieChartData = lazy(
  () => import("../../components/DashboardItems/PieChartData/PieChartData"),
);

const NewsActivityCard = lazy(
  () =>
    import("../../components/DashboardItems/NewsActivityCard/NewsActivityCard"),
);



const DashboardLayout = () => {
  const navigate = useNavigate();
  const {currentUser} = useAuth();
  

  const {
    bookmark = [],
    read = [],
    share = [],
    removeDataHandler,
    setBookmark,
    setRead,
    setShare,
  } = useCustomData();

  const mobileNavigation = [
    {
      name: "Overview",
      icon: <FaHome />,
      target: "#highlights",
    },
    {
      name: "Saved",
      icon: <FaBookmark />,
      target: "#saved-news",
    },
    {
      name: "Shared",
      icon: <FaShareAlt />,
      target: "#shared-news",
    },
    {
      name: "Read",
      icon: <FaBookOpen />,
      target: "#read-news",
    },
  ];

  return (
    <div className="w-full min-h-screen">
      <div
        className="
          w-[94%] 3xs:w-11/12 2xs:w-10/12
          mx-auto
          flex items-start
          gap-5 xl:gap-7
        "
      >
        {/* Desktop sidebar */}
        <DashboardSidebar />

        {/* Main dashboard */}
        <main
          className="
            flex-1 min-w-0
            py-4 3xs:py-5 2xs:py-6 sm:py-8
          "
        >
          {/* Mobile navigation */}
          <nav
            className="
              lg:hidden
              w-full
              flex items-center
              gap-2 mb-6 p-2
              rounded-xl
              bg-white/30
              backdrop-blur-xl
              border border-white/30
              shadow-md
              overflow-x-auto
              scrollbar-hide
            "
          >
            {mobileNavigation.map((item) => (
              <a
                key={item.name}
                href={item.target}
                className="
                  shrink-0
                  flex items-center
                  gap-2
                  px-3 py-2
                  rounded-lg
                  text-xs 2xs:text-sm
                  font-medium
                  text-slate-700
                  hover:bg-blue-100
                  hover:text-blue-600
                  transition-colors
                "
              >
                {item.icon}
                {item.name}
              </a>
            ))}
          </nav>

          {/* Profile cover and overlapping section */}
          <section
            className="
              relative w-full
              mb-24 3xs:mb-28 2xs:mb-32
              xs:mb-36 sm:mb-40
            "
          >
            {/* Profile cover photo */}
            <div
              className={`
                relative w-full
                h-36 3xs:h-40 2xs:h-52
                xs:h-60 sm:h-72 md:h-80
                lg:h-96 xl:h-110
                rounded-lg 3xs:rounded-xl
                border border-white/10
                overflow-hidden shadow-2xl
              `}
            >
              <img
                className="
                  absolute inset-0
                  w-full h-full
                  object-cover
                  blur-sm scale-110
                "
                src={currentUser?.photoURL || demo}
                alt="Profile cover"
              />

              <div
                className="
                  absolute inset-0
                  bg-gray-700/20
                  backdrop-blur-3xl
                  border border-white/10
                  shadow-2xl
                "
              />
            </div>

            {/* User profile section */}
            <div
              className="
                w-full
                h-20 3xs:h-24 2xs:h-28
                xs:h-32 sm:h-36
                absolute bottom-0 left-0
                translate-y-1/2
                sm:translate-y-2/3
                z-20
              "
            >
              <div
                className="
                  w-full h-full
                  flex items-center
                  gap-2 2xs:gap-3 sm:gap-5
                "
              >
                {/* Profile picture */}
                <div
                  className={`
                    w-14 h-14
                    3xs:w-16 3xs:h-16
                    2xs:w-24 2xs:h-24
                    xs:w-28 xs:h-28
                    sm:w-32 sm:h-32
                    xl:w-36 xl:h-36
                    shrink-0
                    rounded-full
                    border-2 sm:border-4
                    ${currentUser?.photoURL ? 
                    'border-blue-500'
                    :
                    ''
                    }
                    
                    overflow-hidden
                    shadow-xl
                  `}
                >
                  <img
                    className="w-full h-full object-cover"
                    src={currentUser?.photoURL || demo}
                    alt="User profile"
                  />
                </div>

                {/* User information */}
                <div
                  className="
                    flex-1 min-w-0
                    flex flex-col
                    3xs:flex-row
                    items-start 3xs:items-center
                    justify-between
                    gap-1 3xs:gap-2
                    px-1 2xs:px-2 sm:px-4
                  "
                >
                  <div className="min-w-0">
                    <h2
                      className="
                        text-xs 3xs:text-sm
                        2xs:text-lg xs:text-xl
                        sm:text-2xl
                        font-bold truncate
                      "
                    >
                      {
                        currentUser?.displayName || 'user name'
                      }
                    </h2>

                    <p
                      className="
                        text-[9px] 3xs:text-[10px]
                        2xs:text-sm
                        text-gray-500 truncate
                      "
                    >
                      @{(currentUser?.displayName)?.split(' ')[0] || 'username'}
                    </p>
                  </div>

                  <button
                    onClick={() => navigate("/auth/settings#profile")}
                    type="button"
                    className="
                      shrink-0
                      px-2 py-1
                      3xs:px-3 3xs:py-1.5
                      2xs:px-4 2xs:py-2
                      sm:px-5 sm:py-2
                      text-[9px] 3xs:text-xs
                      2xs:text-sm
                      font-medium
                      rounded-lg
                      bg-blue-600
                      text-white
                      hover:bg-blue-700
                      transition-colors
                    "
                  >
                    Edit Profile
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Dashboard content */}
          <section
            className="
              w-full
              flex flex-col
              gap-8 3xs:gap-10 sm:gap-12
            "
          >
            {/* Highlights section */}
            {(bookmark.length > 0 || share.length > 0 || read.length > 0) && (
              <section
                id="highlights"
                className="
                scroll-mt-6
                relative isolate
                w-full
                min-h-80 3xs:min-h-96 sm:min-h-120
                flex flex-col items-center
                gap-5 2xs:gap-6
                py-6 3xs:py-8
                px-2 3xs:px-4 2xs:px-5 sm:px-8
                rounded-xl 2xs:rounded-2xl
                bg-white/20
                backdrop-blur-xl
                border border-white/30
                shadow-xl
              "
              >
                <h2
                  className="
                  font-bold
                  text-xl 3xs:text-2xl
                  2xs:text-3xl sm:text-4xl
                  text-slate-900/80
                  text-center
                "
                >
                  Highlights
                </h2>

                <div className="w-full min-w-0 flex justify-center">
                  <div
                    className="
                    w-full max-w-3xl
                    h-64 3xs:h-72
                    2xs:h-80 sm:h-96
                  "
                  >
                    <ErrorBoundary fallback={<CardErrorFallback />}>
                      <Suspense fallback={<NewsCardSkeleton />}>
                        <PieChartData
                          sharedNews={share.length}
                          savedNews={bookmark.length}
                          readNews={read.length}
                        />
                      </Suspense>
                    </ErrorBoundary>
                  </div>
                </div>
              </section>
            )}

            {/* Saved news section */}
            <section
              id="saved-news"
              className="
                scroll-mt-6
                relative isolate
                w-full
                flex flex-col items-center
                gap-5 2xs:gap-6
                py-6 3xs:py-8
                px-2 3xs:px-4 2xs:px-5 sm:px-8
                rounded-xl 2xs:rounded-2xl
                bg-white/20
                backdrop-blur-xl
                border border-white/30
                shadow-xl
              "
            >
              <div className="w-full flex items-center justify-between gap-3">
                <h3
                  className="
                  font-bold
                  text-xl 3xs:text-2xl
                  2xs:text-3xl sm:text-4xl
                  text-slate-900/80
                  text-center
                "
                >
                  Saved News
                </h3>
                {bookmark.length > 1 && (
                  <button
                    onClick={() => setBookmark([])}
                    className="
                    shrink-0 px-3 py-2
                    text-xs sm:text-sm font-medium
                    rounded-lg bg-red-500/10
                    text-red-600
                    hover:bg-red-500 hover:text-white
                    transition-colors
                  "
                  >
                    Remove All
                  </button>
                )}
              </div>

              <div
                className="
                  w-full max-w-4xl mx-auto
                  flex flex-col items-center
                  gap-3 3xs:gap-4 sm:gap-5
                "
              >
                {bookmark.length === 0 ? (
                  <NoNews
                    title="No Saved News!"
                    message="You haven't saved any news articles yet."
                    description="Explore Nexora and bookmark articles you love."
                    onRefresh
                  />
                ) : (
                  bookmark.map((item) => (
                    <ErrorBoundary
                      key={item.id}
                      fallback={<CardErrorFallback />}
                    >
                      <Suspense fallback={<NewsCardSkeleton />}>
                        <NewsActivityCard
                          image={item.image_url}
                          title={item.title}
                          onRemove={() =>
                            removeDataHandler(bookmark, item, setBookmark)
                          }
                          type="saved"
                        />
                      </Suspense>
                    </ErrorBoundary>
                  ))
                )}
              </div>
            </section>

            {/* Shared news section */}
            <section
              id="shared-news"
              className="
                scroll-mt-6
                relative isolate
                w-full
                flex flex-col items-center
                gap-5 2xs:gap-6
                py-6 3xs:py-8
                px-2 3xs:px-4 2xs:px-5 sm:px-8
                rounded-xl 2xs:rounded-2xl
                bg-white/20
                backdrop-blur-xl
                border border-white/30
                shadow-xl
              "
            >
            <div className="w-full flex items-center justify-between gap-3">
              <h3
                className="
                  font-bold
                  text-xl 3xs:text-2xl
                  2xs:text-3xl sm:text-4xl
                  text-slate-900/80
                  text-center
                "
              >
                Shared News
              </h3>
              {share.length > 1 && (
                  <button
                    onClick={() => setShare([])}
                    className="
                    shrink-0 px-3 py-2
                    text-xs sm:text-sm font-medium
                    rounded-lg bg-red-500/10
                    text-red-600
                    hover:bg-red-500 hover:text-white
                    transition-colors
                  "
                  >
                    Remove All
                  </button>
                )}

            </div>

              <div
                className="
                  w-full max-w-4xl mx-auto
                  flex flex-col items-center
                  gap-3 3xs:gap-4 sm:gap-5
                "
              >
                {share.length === 0 ? (
                  <NoNews
                    title="No Shared News!"
                    message="You haven't shared any news articles yet."
                    description="Discover interesting articles and share them with others."
                    onRefresh
                  />
                ) : (
                  share.map((item) => (
                    <ErrorBoundary
                      key={item.id}
                      fallback={<CardErrorFallback />}
                    >
                      <Suspense fallback={<NewsCardSkeleton />}>
                        <NewsActivityCard
                          image={item.image_url}
                          title={item.title}
                          type="shared"
                          count={item.quantity}
                          onRemove={() =>
                            removeDataHandler(share, item, setShare)
                          }
                        />
                      </Suspense>
                    </ErrorBoundary>
                  ))
                )}
              </div>
            </section>

            {/* Read news section */}
            <section
              id="read-news"
              className="
                scroll-mt-6
                relative isolate
                w-full
                flex flex-col items-center
                gap-5 2xs:gap-6
                py-6 3xs:py-8
                px-2 3xs:px-4 2xs:px-5 sm:px-8
                rounded-xl 2xs:rounded-2xl
                bg-white/20
                backdrop-blur-xl
                border border-white/30
                shadow-xl
              "
            >
            <div className="w-full flex items-center justify-between gap-3">
              <h3
                className="
                  font-bold
                  text-xl 3xs:text-2xl
                  2xs:text-3xl sm:text-4xl
                  text-slate-900/80
                  text-center
                "
              >
                Read News
              </h3>

              {read.length > 1 && (
                  <button
                    onClick={() => setRead([])}
                    className="
                    shrink-0 px-3 py-2
                    text-xs sm:text-sm font-medium
                    rounded-lg bg-red-500/10
                    text-red-600
                    hover:bg-red-500 hover:text-white
                    transition-colors
                  "
                  >
                    Remove All
                  </button>
                )}

            </div>

              <div
                className="
                  w-full max-w-4xl mx-auto
                  flex flex-col items-center
                  gap-3 3xs:gap-4 sm:gap-5
                "
              >
                {read.length === 0 ? (
                  <NoNews
                    title="No Read News!"
                    message="You haven't read any news articles yet."
                    description="Start exploring the latest stories on Nexora."
                    onRefresh
                  />
                ) : (
                  read.map((item) => (
                    <ErrorBoundary
                      key={item.id}
                      fallback={<CardErrorFallback />}
                    >
                      <Suspense fallback={<NewsCardSkeleton />}>
                        <NewsActivityCard
                          image={item.image_url}
                          title={item.title}
                          type="read"
                          count={item.quantity}
                          onRemove={() =>
                            removeDataHandler(read, item, setRead)
                          }
                        />
                      </Suspense>
                    </ErrorBoundary>
                  ))
                )}
              </div>
            </section>
          </section>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
