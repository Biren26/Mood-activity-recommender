import { ReactNode } from "react";

// Layout wrapper for authentication pages (Login / Register)
export default function AuthLayout({children}: { children: ReactNode}){
    return(
        <div className="min-h-screen flex items-center justify-center">
            <div className="w-full max-w-md  mx-auto">
                {children}
            </div>
        </div>
    );
}