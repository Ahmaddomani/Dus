import { useState, useEffect } from "react";
import { Info, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Types
import { Page } from "./types";

// Layout Components
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";

// Page Components
import { HomePage } from "./components/pages/HomePage";
import { AboutPage } from "./components/pages/AboutPage";
import { ProjectsPage } from "./components/pages/ProjectsPage";
import { ImpactPage } from "./components/pages/ImpactPage";
import { VolunteerPage } from "./components/pages/VolunteerPage";
import { DonatePage } from "./components/pages/DonatePage";
import { VerifyPage } from "./components/pages/VerifyPage";
import { IssuancePage } from "./components/pages/IssuancePage";
import { NewsPage } from "./components/pages/NewsPage";
import { ContactPage } from "./components/pages/ContactPage";
import { AdminDashboard } from "./components/pages/AdminDashboard";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.dir = "rtl";
    document.documentElement.lang = "ar";
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={setCurrentPage} />;
      case "about":
        return <AboutPage />;
      case "projects":
        return <ProjectsPage />;
      case "impact":
        return <ImpactPage />;
      case "verify":
        return <VerifyPage />;
      case "volunteer":
        return <VolunteerPage />;
      case "donate":
        return <DonatePage />;
      case "issuance":
        return <IssuancePage />;
      case "news":
        return <NewsPage />;
      case "contact":
        return <ContactPage />;
      case "admin":
        return <AdminDashboard />;
      default:
        return (
          <div className="min-h-[60vh] flex flex-center justify-center items-center text-stone-400">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mx-auto">
                <Info size={40} />
              </div>
              <h2 className="text-2xl font-bold text-stone-900">قيد التطوير</h2>
              <p>هذه الصفحة ستكون متاحة قريباً ضمن التحديثات القادمة.</p>
              <button
                onClick={() => setCurrentPage("home")}
                className="text-emerald-600 font-bold flex items-center gap-2 mx-auto"
              >
                <ArrowLeft size={20} /> العودة للرئيسية
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 font-sans selection:bg-emerald-100 selection:text-emerald-900 font-cairo">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="pt-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}
