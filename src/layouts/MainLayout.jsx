"use client";

import { children } from "react";

export default function MainLayout({ children }) {
  return (
    <div className="main-layout min-h-screen bg-swedish-cream">
      {children}
    </div>
  );
}