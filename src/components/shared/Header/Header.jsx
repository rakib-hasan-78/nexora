import React from "react";
import { Link } from "react-router";
import Logo from "./../../basic/Logo/Logo";
import Slogan from "./../../basic/Slogan/Slogan";
import NewsDate from "../../basic/NewsDate/NewsDate";
import ScrollElement from './../../basic/ScrollElement/ScrollElement';
import PrimaryNav from './../../basic/PrimaryNav/PrimaryNav';
import AuthenticationNav from './../../basic/AuthenticationNav/AuthenticationNav';
import useConfigLayout from "../../../CustomHooks/useConfigLayout/useConfigLayout";
import { useAuth } from "../../../contexts/AuthContext/AuthContext";
import UserInfo from "../../basic/UserInfo/UserInfo";

const Header = () => {
  const {currentUser} = useAuth();
  const {isGetConfig} = useConfigLayout();
  const marqueeNews = isGetConfig('marqueeNews')
  const headerLogoSection = isGetConfig('headerLogoSection')
  const primaryNav = isGetConfig('primaryNav')
  return (
    <div className="w-full flex flex-col items-center content-center">
    {/* first half of header */}
    {
      headerLogoSection &&
      <div className="3xs:max-w-full 3xl:max-w-7xl">
        {/**** logo ****/}
        <div className="w-full 3xs:h-16 2xs:h-20 sm:h-24 md:h-28 3xl:h-36 flex justify-center">
          <Link
          to={'/'}
           className="w-full flex justify-center">
            <Logo />
          </Link>
        </div>
        {/* company slogan */}
        <div className="3xs:-my-2.5 2xs:-my-4 lg:-my-7">
          <Slogan />
        </div>
        <div className="3xs:my-3 3xl:my-8 text-center text-primary/70 3xs:font-semibold 3xs:text-sm lg:text-xl lg:font-extrabold">
          <NewsDate />
        </div>
      </div>

    }
      {/* second half of header */}
      {/* marquee */}

      {
        marqueeNews &&
      <div className="3xs:w-full lg:w-9/12 flex items-center border-slate-700/60  shadow-2xl">
        <ScrollElement />
      </div>  

      }

      {/* nav section */}

      {/* handling display content in routes */}

      {
      primaryNav &&
      <div className="3xs:w-full lg:w-9/12 h-20 flex items-center justify-end my-6 text-sm">
      <nav className="w-6/12 h-20 py-2 3xs:hidden lg:flex items-center p-1 text-neutral-700/65 font-light">
        <PrimaryNav />
      </nav>
      <nav className="3xs:w-5/12  lg:w-3/12 h-20 flex items-center justify-end">
        {
          currentUser ?
          <UserInfo /> 
          :
          <AuthenticationNav />

        }
      </nav>
      </div>

      }
    </div>
  );
};

export default Header;
