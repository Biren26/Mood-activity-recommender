"use client";

import { Bell, User, Settings, Info, CircleHelp, LogOut, Mail, CircleUser } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { logoutUser } from "@/services/authService";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Navbar() {
  const router = useRouter();
  const { user, setUser } = useAuth();
  const isLoggedIn = !!user;

  const initials = user?.name
    ?.split(" ")
    .map((namePart) => namePart[0])
    .join("")
    .slice(0, 2) || "U";

  const handleLogout = async () => {
    try {
      await logoutUser();
    } finally {
      setUser(null);
      router.push("/login");
    }
  };

  return (
    <nav className="fixed top-0 w-full px-8 py-4 flex items-center justify-between bg-white dark:bg-zinc-950 border-b  border-surface-variant z-40">
      <div className="flex items-center gap-8">
        <div className="flex items-center">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/felto.png"
              alt="Felto logo"
              width={40}
              height={40}
              priority
            />
            <span className="text-3xl font-medium tracking-tight font-display text-black dark:text-white">Felto</span>
          </Link>
        </div>

        {isLoggedIn && (
          <div className="hidden md:flex gap-6 h-full items-center mt-2">
            <Link
              href="/"
              className="text-primary font-bold font-body text-sm border-b-2 border-primary pb-1 flex items-center"
            >
              Dashboard
            </Link>
          </div>
        )}
      </div>

      <div className="flex items-center gap-5">
        {!isLoggedIn && (
          <>
            <Link className={buttonVariants({ variant: "ghost" })} href="/contact">Contact us</Link>
            <Link className={buttonVariants({ variant: "ghost" })} href="/about">About</Link>
          </>
        )}

        {isLoggedIn && (
          <button className="text-on-surface-variant hover:text-primary transition-colors duration-200 ml-2">
            <Bell className="w-6 h-6" />
          </button>
        )}

        <ThemeToggle />

        <div className="flex items-center gap-2">
          {isLoggedIn ? (
            <Sheet>
              <SheetTrigger render={
                <button
                  id="profileTrigger"
                  type="button"
                  className="relative rounded-full overflow-hidden w-10 h-10 border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-transform active:scale-95"
                />
              }>
                <Avatar className="w-full h-full">
                  <AvatarImage src={`https://ui-avatars.com/api/?name=${user?.name || "User"}&background=005da7&color=fff`} />
                  <AvatarFallback>{initials}</AvatarFallback>
                </Avatar>
              </SheetTrigger>
              <SheetContent className="w-[320px] p-0 flex flex-col bg-surface-container-lowest border-l-surface-variant text-on-surface">
                <SheetHeader className="p-6 border-b border-surface-variant text-left space-y-0">
                  <div className="flex items-center gap-4">
                    <Avatar className="w-14 h-14 border border-surface-variant">
                      <AvatarImage src={`https://ui-avatars.com/api/?name=${user?.name || "User"}&background=005da7&color=fff`} />
                      <AvatarFallback>{initials}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col overflow-hidden">
                      <SheetTitle className="font-display text-lg text-on-surface truncate">{user?.name}</SheetTitle>
                      <span className="font-body text-sm text-on-surface-variant truncate">{user?.email}</span>
                    </div>
                  </div>
                </SheetHeader>
                <nav className="flex flex-col py-2 w-full flex-1 overflow-y-auto">
                  <SheetClose render={
                    <Link
                      href="/profile"
                      id="profileLink"
                      className="flex items-center px-6 py-4 mx-2 rounded-lg hover:bg-surface-container-high hover:translate-x-1 transition-all group cursor-pointer text-on-surface"
                    />
                  }>
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-surface-container mr-4 group-hover:bg-primary-container/10 transition-colors pointer-events-none">
                      <User className="w-5 h-5 text-on-surface-variant group-hover:text-primary transition-colors" />
                    </div>
                    <span className="font-body font-semibold text-sm flex-1 pointer-events-none">Profile</span>
                  </SheetClose>
                  <Link
                    href="/Settings"
                    className="flex items-center px-6 py-4 mx-2 rounded-lg hover:bg-surface-container-high hover:translate-x-1 transition-all group cursor-pointer text-on-surface"
                  >
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-surface-container mr-4 group-hover:bg-primary-container/10 transition-colors">
                      <Settings className="w-5 h-5 text-on-surface-variant group-hover:text-primary transition-colors" />
                    </div>
                    <span className="font-body font-semibold text-sm flex-1">Settings</span>
                  </Link>
                  <Link
                    href="/contact"
                    className="flex items-center px-6 py-4 mx-2 rounded-lg hover:bg-surface-container-high hover:translate-x-1 transition-all group cursor-pointer text-on-surface"
                  >
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-surface-container mr-4 group-hover:bg-primary-container/10 transition-colors">
                      <Mail className="w-5 h-5 text-on-surface-variant group-hover:text-primary transition-colors" />
                    </div>
                    <span className="font-body font-semibold text-sm flex-1">Contact us</span>
                  </Link>
                  <Link
                    href="/about"
                    className="flex items-center px-6 py-4 mx-2 rounded-lg hover:bg-surface-container-high hover:translate-x-1 transition-all group cursor-pointer text-on-surface"
                  >
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-surface-container mr-4 group-hover:bg-primary-container/10 transition-colors">
                      <Info className="w-5 h-5 text-on-surface-variant group-hover:text-primary transition-colors" />
                    </div>
                    <span className="font-body font-semibold text-sm flex-1">About</span>
                  </Link>
                  <Link
                    href="/Help"
                    className="flex items-center px-6 py-4 mx-2 rounded-lg hover:bg-surface-container-high hover:translate-x-1 transition-all group cursor-pointer text-on-surface"
                  >
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-surface-container mr-4 group-hover:bg-primary-container/10 transition-colors">
                      <CircleHelp className="w-5 h-5 text-on-surface-variant group-hover:text-primary transition-colors" />
                    </div>
                    <span className="font-body font-semibold text-sm flex-1">Help</span>
                  </Link>
                </nav>
                <div className="p-2 border-t border-surface-variant mb-4">
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center px-4 py-2 rounded-lg font-body font-semibold text-sm text-error hover:bg-error-container/50 transition-colors duration-200"
                  >
                    <LogOut className="w-5 h-5 mr-2" />
                    Logout
                  </button>
                </div>
              </SheetContent>
            </Sheet>
          ) : (
            <Link href="/login" className="flex items-center gap-2 group">
              <CircleUser className="w-6 h-6 text-gray-700 dark:text-gray-300 group-hover:text-black dark:group-hover:text-white transition" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-black dark:group-hover:text-white transition">Sign up</span>
            </Link>
            // <Link href="/login" className="flex items-center gap-2 group">
            //   <CircleUser className="w-6 h-6 text-gray-700 group-hover:text-black transition" />
            //   <span className="text-sm font-medium text-gray-700 group-hover:text-black transition">Sign up</span>
            // </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
