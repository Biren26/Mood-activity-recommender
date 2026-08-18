"use client";

import { motion } from "motion/react";
import { Camera } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

//profile setting
export default function ProfileSettings() {
  const router = useRouter();
  const { user } = useAuth();
  const isLoggedIn = !!user;
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const nameParts = user?.name?.trim().split(/\s+/) ?? [];
    setFirstName(nameParts[0] ?? "");
    setLastName(nameParts.slice(1).join(" ") ?? "");
    setEmail(user?.email ?? "");
  }, [user?.name, user?.email]);

  const initials = user?.name
    ?.split(" ")
    .map((namePart) => namePart[0])
    .join("")
    .slice(0, 2) || "U";

  const handleCancel = () => {
    router.push("/");
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/");
  };

  return (
    <motion.div
      initial={{ x: 20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 20, opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-zinc-950 text-black dark:text-white min-h-screen flex flex-col items-center"
    >
      <main className="flex-1 p-5 md:p-8 w-full max-w-4xl mt-16 md:mt-24">
        <header className="mb-8">
          <h1 className="font-display text-3xl font-bold tracking-tight text-on-surface mb-2">User Profile</h1>
          <p className="font-body text-base text-on-surface-variant">Manage your personal information and preferences.</p>
        </header>

        <section className="bg-surface-container-lowest rounded-xl p-6 md:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.04)] mb-6 flex flex-col md:flex-row items-center gap-6">
          <div className="relative group cursor-pointer">
            <Avatar className="w-32 h-32 border-4 border-surface shadow-sm">
              <AvatarImage src={`https://ui-avatars.com/api/?name=${user?.name || "User"}&background=005da7&color=fff`} />
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
            <div className="absolute inset-0 bg-on-background/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera className="w-8 h-8 text-on-secondary" />
            </div>
          </div>
          <div className="text-center md:text-left flex-1">
            <h2 className="font-display font-semibold text-lg text-on-surface mb-1">Profile Picture</h2>
            <p className="font-body text-sm text-on-surface-variant mb-4">Upload a image under  5MB.</p>
            <div className="flex gap-2 justify-center md:justify-start">
              <Button className="h-12 px-4 rounded-lg bg-primary text-primary-foreground font-body font-semibold border-outline-variant  hover:bg-primary/90 transition-colors shadow-sm">
                Upload New
              </Button>
              <Button variant="outline" className="h-12 px-4 rounded-lg border-outline-variant text-on-surface-variant font-body font-semibold hover:bg-surface-container-low transition-colors">
                Remove
              </Button>
            </div>
          </div>
        </section>

        <section className="bg-surface-container-lowest rounded-xl p-6 md:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
          <h3 className="font-display font-semibold text-lg text-on-surface mb-6 border-b border-surface-container-high pb-2">Personal Information</h3>
          <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <Label htmlFor="firstName" className="font-body font-semibold text-sm text-on-surface">First Name</Label>
              <Input
                id="firstName"
                type="text"
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                className="border-outline-variant rounded-lg p-2 font-body text-sm text-on-surface h-12 focus-visible:ring-primary focus-visible:ring-offset-0 focus:border-primary transition-all shadow-none"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="lastName" className="font-body font-semibold text-sm text-on-surface">Last Name</Label>
              <Input
                id="lastName"
                type="text"
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
                className="border-outline-variant rounded-lg p-2 font-body text-sm text-on-surface h-12 focus-visible:ring-primary focus-visible:ring-offset-0 focus:border-primary transition-all shadow-none"
              />
            </div>
            <div className="flex flex-col gap-2 md:col-span-2">
              <Label htmlFor="email" className="font-body font-semibold text-sm text-on-surface">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="border-outline-variant rounded-lg p-2 font-body text-sm text-on-surface h-12 focus-visible:ring-primary focus-visible:ring-offset-0 focus:border-primary transition-all shadow-none"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="mobile" className="font-body font-semibold text-sm text-on-surface">Mobile Number</Label>
              <Input
                id="mobile"
                type="tel"
                defaultValue="978123-4567"
                className="border-outline-variant rounded-lg p-2 font-body text-sm text-on-surface h-12 focus-visible:ring-primary focus-visible:ring-offset-0 focus:border-primary transition-all shadow-none"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="location" className="font-body font-semibold text-sm text-on-surface">Location</Label>
              <Input
                id="location"
                type="text"
                placeholder="City, Country"
                defaultValue="San Francisco, USA"
                className="border-outline-variant rounded-lg p-2 font-body text-sm text-on-surface h-12 focus-visible:ring-primary focus-visible:ring-offset-0 focus:border-primary transition-all shadow-none"
              />
            </div>
            <div className="md:col-span-2 flex justify-end gap-4 mt-2 pt-6 border-t border-surface-container-high">
              {/* Cancel Action Button wrapper */}
              <Button
                asChild
                variant="ghost"
                className="h-12 px-4 text-on-surface-variant border-outline-variant  font-body font-semibold text-sm hover:text-on-surface hover:bg-surface-container-low transition-colors"
              >
                <Link href="/">Cancel</Link>
              </Button>

              {/* Save Changes Form Submission Button wrap */}
              <Button
                type="submit" // Using actual form submission execution triggers handleSave natively
                className="h-12 px-6 rounded-lg bg-primary text-primary-foreground border-outline-variant  font-body font-semibold text-sm hover:bg-primary/90 transition-colors shadow-sm"
              >
                Save Changes
              </Button>
            </div>
          </form>
        </section>
      </main>
    </motion.div>
  );
}
