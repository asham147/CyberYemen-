import { Outlet } from "react-router-dom";
import { useEffect } from "react";
import { useAppStore } from "../../store";
import Navbar from "./Navbar";

export default function Layout() {
  const theme = useAppStore(state => state.theme);
  
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Set initial dir explicitly
  useEffect(() => {
    const lang = useAppStore.getState().language;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, []);

  return (
    <div className="min-h-screen text-text-main flex flex-col font-sans">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
