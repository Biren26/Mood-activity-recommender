"use client";

// Context and provider for global user authentication state
import {createContext, useContext, useEffect, useState, type ReactNode,} from "react";
import { getCurrentUser } from "@/services/authService";
import type { UserOut } from "@/types/user";

type AuthContextType = {
    user: UserOut | null;
    setUser: (user: UserOut | null) => void;
    loading: boolean;
};


// Create authentication context instance
const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<UserOut | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadUser() {
            try {
                const current = await getCurrentUser();
                setUser(current);
            } catch {
                setUser(null);
            } finally {
                setLoading(false);
            }
        }

        loadUser();
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                setUser,
                loading,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

// Custom hook to access authentication context throughout the app
export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }

    return context;
}