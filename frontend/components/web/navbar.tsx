import { CircleUser } from "lucide-react";
import Link from "next/link"
import Image from "next/image";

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

            <div className="flex items-center gap-10">
                <Link href="/">Contact us</Link>
                <Link href="/">About</Link>

                <div className="flex items-center gap-2">
                    <Link href="/profile" className="flex items-center">
                        <CircleUser className="w-6 h-6 text-gray-700 hover:text-black transition" />
                        <span>Sign up</span>
                    </Link>
                </div>
            </div>
        </nav>
    );
}