import React from "react";
import { createBrowserRouter } from "react-router";
import Root from "../pages/Root/Root";
import Home from "../pages/Home/Home";
import AllNews from "../pages/AllNews/AllNews";
import TechAndSci from "../pages/TechAndSci/TechAndSci";
import WellBeing from "../pages/WellBeing/WellBeing";
import Sports from "../pages/Sports/Sports";
import Contact from "../pages/Contact/Contact";
import NewsDetails from "../components/basic/NewsDetails/NewsDetails";
import Authentication from "../pages/Authentication/Authentication";
import Dashboard from './../pages/Dashboard/Dashboard';
import Settings from "../components/DashboardItems/Settings/Settings";
import Registration from "../components/basic/Registration/Registration";
import LoginAuthentication from "../components/DashboardItems/LoginAuthentication/LoginAuthentication";
import ErrorPage from "../components/basic/Error/ErrorPage/ErrorPage";
import ProtectedRouter from "./ProtectedRouter/ProtectedRouter";





const router = createBrowserRouter([



  {
    path: "/",
    Component: Root,
    errorElement:<ErrorPage/>,
    children: [
      {
        index: true,
        Component: Home,
      },
      { path: "all-news", Component: AllNews },
      {
        path: "tech&sci",
        Component: TechAndSci,
      },
      {
        path: "well-being",
        Component: WellBeing,
      },
      {
        path: "sports",
        Component: Sports,
      },
      {
        path: "contact",
        Component: Contact,
      },
      {
        path: "news/:id",
        element:<ProtectedRouter>

        <NewsDetails />,
        </ProtectedRouter>,
                

        loader: ({ params }) => {
          return fetch("/data/news.json")
            .then((res) => res.json())
            .then((data) => data.find((item) => item.id === params.id));
        },
        handle: {
          handleFooter: false,
          marqueeNews: false,
          primaryNav: false,
        },
      },
    ],
  },

  //**  routes based on authentication

  {
    path: "/auth",
    Component:Authentication,
    children:[
        {
            index:true,
            Component: Registration,
        },
        {
            path:'registration',
            Component: Registration,
        },
        {
          path:'login',
          Component:LoginAuthentication,
        },
        {
            path:'dashboard',
            element: 
              <ProtectedRouter>
              <Dashboard />,
              </ProtectedRouter>,
              
            handle:{
              handleHeader:true,
              headerLogoSection:false,
              marqueeNews:false,
              primaryNav: false,
              isCta:false,
              isFooterLinks: false,
              isBorder:false,
            }
        },
        {
          path:'settings',
          element:
                   <Settings/>,
                    

          handle:{
            handleHeader:false,
            isCta: false,
            isFooterLinks: false,
            isBorder:false,

          }
        }
    ]
  },
]);

export default router;
