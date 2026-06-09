import { CircleUser } from "lucide-react";
import Link from "next/link"
import Image from "next/image";
import { buttonVariants } from "@/components/ui/button"
import { ThemeToggle } from "./theme-toggle";

export function Navbar(){
    return(
        <nav className="w-full px-8 py-4 flex items-center justify-between" >
            <div className="flex items-center ">
                <Link href="/" className="flex items-center gap-0">
                   <Image
                        src="/logo/felto.png"
                        alt="Mood logo"
                        width={56}
                        height={56}
                        priority
                    />
                   <span className="text-3xl font-medium tracking-tight">Felto</span>
                </Link>
            </div>

            <div className="flex items-center gap-5">
                <Link className={buttonVariants({ variant: "ghost" })} href="/contact">Contact us</Link>
                <Link className={buttonVariants({ variant: "ghost" })} href="/about">About</Link>

                <div className="flex items-center gap-2">
                    <Link href="/auth/sign-up" className="flex items-cente gap-2">
                        <CircleUser className="w-6 h-6 text-gray-700 hover:text-black transition" />
                        <span>Sign up</span>
                    </Link>
                </div>

                <ThemeToggle />
            </div>
        </nav>
    );
}