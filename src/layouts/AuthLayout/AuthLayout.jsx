import React from "react";
import Header from "../../components/shared/Header/Header";
import Footer from "../../components/shared/Footer/Footer";
import { Outlet, useLocation } from "react-router";
import useConfigLayout from "../../CustomHooks/useConfigLayout/useConfigLayout";

const AuthLayout = () => {
  const location = useLocation();
  const { handleHeader, handleFooter } = useConfigLayout();

  return (
    <div
      className={`
        w-full min-h-screen flex flex-col
        ${
          location.pathname === "/auth/dashboard"
            ? "dashboard-bg"
            : "bg-primary-content"
        }
      `}
    >
      {/* Header */}
      {handleHeader && (
        <header className="w-full">
          <Header />
        </header>
      )}

      {/* Main Content */}
      <main className="w-full flex-1 flex items-center justify-center px-4 py-5">
        <Outlet />
      </main>

      {/* Footer */}
      {handleFooter && (
        <footer className="w-full">
          <Footer />
        </footer>
      )}
    </div>
  );
};

export default AuthLayout;