import { Navbar } from "@/components/layout/navbar";
import { ReactNode } from "react";

export default function SharedLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col ">
      {/* 1. Navbar stays statically attached to the top */}
      <Navbar />
      
      {/* 2. Padding-top handles fixed offset. relative z-10 makes page content stack below z-40 navbar */}
      <main className="flex-1 pt-0 ">
        {children}
      </main>
    </div>
  );
}