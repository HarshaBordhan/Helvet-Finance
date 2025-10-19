"use client";

import Navbar from "./Navbar";
import Footer from "./Footer";

export function BaseLayout({ children }) {
  return (
    <div className="relative">
      <main className="relative z-[1] mx-auto w-full">
        <div className="bg-white relative">
          <Navbar />
          {children}
        </div>
      </main>
      <div className="bottom_blank relative z-[-1] w-full h-[80vh] sm:hidden"></div>
      <Footer />
    </div>
  );
}
