"use client";


import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function MainLayout({ children, activeCategory, onCategoryChange }) {
  return (
    <div className="min-h-screen bg-brand-paperWarm dark:bg-brand-ink flex flex-col">
      <Header activeCategory={activeCategory} onCategoryChange={onCategoryChange} />
      <main className="flex-1 w-full">
        {children}
      </main>
      <Footer />
    </div>
  );
}