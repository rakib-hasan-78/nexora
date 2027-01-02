import React, { useState, useEffect } from "react";
import { Link } from "react-router";
import Logo from "./../../basic/Logo/Logo";
import Slogan from "./../../basic/Slogan/Slogan";
import NewsDate from "../../basic/NewsDate/NewsDate";
import ScrollElement from "./../../basic/ScrollElement/ScrollElement";
import PrimaryNav from "./../../basic/PrimaryNav/PrimaryNav";
import AuthenticationNav from "./../../basic/AuthenticationNav/AuthenticationNav";
import useConfigLayout from "../../../CustomHooks/useConfigLayout/useConfigLayout";
import { useAuth } from "../../../contexts/AuthContext/AuthContext";
import UserInfo from "../../basic/UserInfo/UserInfo";
import { AdhesiveContainer } from "@adhesivejs/react";
import navLogo from "../../../assets/nav-log.png";
import { HiBars3BottomLeft, HiOutlineXMark } from "react-icons/hi2";
import useToggle from "./../../../CustomHooks/useToggle/useToggle";
import MobileNav from "../../basic/MobileNav/MobileNav";
const Header = () => {
  const { currentUser } = useAuth();
  const { isGetConfig } = useConfigLayout();
  const [isStuck, setIsStuck] = useState(false);

  const marqueeNews = isGetConfig("marqueeNews");
  const headerLogoSection = isGetConfig("headerLogoSection");
  const primaryNav = isGetConfig("primaryNav");
  const [toggle, toggleHandler] = useToggle();

  useEffect(() => {
    const handleScroll = () => {
      // Triggers once user scrolls past the logo & marquee (~280px)
      setIsStuck(window.scrollY > 280);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="w-full flex flex-col items-center content-center">
      {/* first half of header */}
      {headerLogoSection && (
        <div className="3xs:max-w-full 3xl:max-w-7xl">
          <div className="w-full 3xs:h-16 2xs:h-20 sm:h-24 md:h-28 3xl:h-36 flex justify-center">
            <Link to={"/"} className="w-full flex justify-center">
              <Logo />
            </Link>
          </div>
          <div className="3xs:-my-2.5 2xs:-my-4 lg:-my-7">
            <Slogan />
          </div>
          <div className="3xs:my-3 3xl:my-8 text-center text-primary/70 3xs:font-semibold 3xs:text-sm lg:text-xl lg:font-extrabold">
            <NewsDate />
          </div>
        </div>
      )}

      {/* marquee */}
      {marqueeNews && (
        <div className="3xs:w-full lg:w-9/12 flex items-center border-slate-700/60 shadow-2xl">
          <ScrollElement />
        </div>
      )}

      {/* nav section */}
      {primaryNav && (
        <div className="3xs:w-full lg:w-9/12">
          <AdhesiveContainer
            position="top"
            offset={0}
            zIndex={50}
            outerClassName="w-full"
            innerClassName="w-full"
          >
            <div
              className={`w-full h-20 flex items-center justify-end gap-8 text-sm transition-all duration-300 ${
                isStuck
                  ? "my-0 px-6 bg-primary-content/90 backdrop-blur-md shadow-lg rounded-b-2xl"
                  : "my-6 bg-transparent"
              }`}
            >
              <nav className="lg:hidden w-full">
                {/* Hamburger Trigger Button */}
                <button
                  onClick={toggleHandler}
                  type="button"
                  aria-label="Menu"
                  className="p-2.5 rounded-xl bg-white/70 border border-neutral-200/80 text-neutral-700 shadow-xs cursor-pointer"
                >
                  {toggle ? (
                    <HiOutlineXMark />
                  ) : (
                    <HiBars3BottomLeft className="w-5 h-5" />
                  )}
                </button>
                {
                  toggle &&
                  <MobileNav
                   isOpen={toggle}
                    onClose={toggleHandler}
                   />
                }
              </nav>
              <nav className="flex-1 h-20 py-2 3xs:hidden lg:flex items-center justify-end text-neutral-700/65 font-light">
                {isStuck && (
                  <div className="">
                    <figure className="w-24">
                      <Link to={"/"}>
                        <img src={navLogo} alt="nav-logo" />
                      </Link>
                    </figure>
                  </div>
                )}
                <PrimaryNav />
              </nav>

              <nav className="shrink-0 h-20 flex items-center justify-end">
                {currentUser ? <UserInfo /> : <AuthenticationNav />}
              </nav>
            </div>
          </AdhesiveContainer>
        </div>
      )}
    </div>
  );
};

export default Header;
