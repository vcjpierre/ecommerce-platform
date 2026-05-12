import { Outlet } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { ThemeProvider } from "../../context/ThemeContext";
import { NotificationProvider } from "../../context/NotificationContext";
import { RecentlyViewedProvider } from "../../context/RecentlyViewedContext";
import ToastContainer from "../auth/ToastContainer";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout() {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <NotificationProvider>
          <RecentlyViewedProvider>
            <div className="min-h-screen flex flex-col bg-white text-brand dark:bg-slate-900 transition-colors">
              <Header />
              <main className="flex-1">
                <Outlet />
              </main>
              <Footer />
              <ToastContainer />
            </div>
          </RecentlyViewedProvider>
        </NotificationProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
}
