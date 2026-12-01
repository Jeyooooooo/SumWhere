import { Route, Routes, useLocation } from "react-router";
import Header from "./components/Header.tsx";
import Footer from "./components/Footer.tsx";
import ScrollManager from "./components/ScrollManager.tsx";
import BackToTop from "./components/BackToTop.tsx";
import Home from "./pages/Home.tsx";
import SqlPage from "./pages/SqlPage.tsx";
import ExcelPage from "./pages/ExcelPage.tsx";
import ComparePage from "./pages/ComparePage.tsx";
import NotFound from "./pages/NotFound.tsx";

export default function App() {
  const { pathname } = useLocation();

  return (
    <div className="relative flex min-h-screen flex-col font-sans">
      <ScrollManager />
      <BackToTop />
      <Header />
      {/* Keyed by path so each page fades in once when you navigate to it. */}
      <main key={pathname} className="mx-auto w-full max-w-375 flex-1 animate-enter px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sql" element={<SqlPage />} />
          <Route path="/excel" element={<ExcelPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
