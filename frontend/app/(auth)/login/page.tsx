"use client";

import { LoginSchema } from "@/schemas/login";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldGroup, Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { X } from "lucide-react";
import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import { Button, buttonVariants } from "@/components/ui/button";
import { getCurrentUser, loginUser, loginWithGoogle } from "@/services/authService";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

// Form input values inferred from login schema
type LoginFormValues = {
    email: string;
    password: string;
};


// User login page component supporting email/password and Google OAuth
export default function Sign_Up() {
    const router = useRouter();
    const { setUser } = useAuth();
    const [serverError, setServerError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const googleButtonRef = useRef<HTMLDivElement>(null);

    const handleGoogleResponse = async (response: any) => {
        setServerError(null);
        setIsLoading(true);

        try {
            await loginWithGoogle(response.credential);
            const currentUser = await getCurrentUser();
            setUser(currentUser);
            router.push("/");
        } catch (error: unknown) {
            const detail = (error as { response?: { data?: { detail?: string } } }).response?.data?.detail;
            setServerError(detail || "Google login failed. Try again.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        const interval = setInterval(() => {
            if (typeof window !== "undefined" && (window as any).google?.accounts?.id) {
                clearInterval(interval);
                const google = (window as any).google;
                google.accounts.id.initialize({
                    client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
                    callback: handleGoogleResponse,
                });
                if (googleButtonRef.current) {
                    google.accounts.id.renderButton(googleButtonRef.current, {
                        theme: "outline",
                        size: "large",
                        width: 380,
                    });
                }
            }
        }, 100);

        return () => clearInterval(interval);
    }, []);

    const form = useForm<LoginFormValues>({
        resolver: zodResolver(LoginSchema),
        mode: "onChange",
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const onSubmit = async (data: LoginFormValues) => {
        setServerError(null);
        setIsLoading(true);

        try {
            await loginUser({
                email: data.email,
                password: data.password,
            });

            const currentUser = await getCurrentUser();
            setUser(currentUser);
            router.push("/");
        } catch (error: unknown) {
            const detail = (error as { response?: { data?: { detail?: string } } }).response?.data?.detail;
            setServerError(detail || "Login failed. Try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card className="relative">
            <CardHeader>
                <Link
                    href="/"
                    className={buttonVariants({
                        variant: "ghost",
                        size: "icon",
                        className:
                            "absolute top-0 right-0  hover:text-white hover:bg-red-500 dark:hover:text-white dark:hover:bg-red-500 transition-colors"
                    })}
                >
                    <X className='h-6 w-6' />
                </Link>
                <CardTitle>Welcome Back</CardTitle>
            </CardHeader>
            <CardContent>
                {serverError && (
                    <p className="text-sm text-red-500 mb-4">{serverError}</p>
                )}

                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <FieldGroup>
                        <Controller
                            name="email"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field>
                                    <FieldLabel>Email</FieldLabel>
                                    <Input
                                        aria-invalid={fieldState.invalid}
                                        placeholder="Email" type="email" {...field} />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />

                        <Controller
                            name="password"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field>
                                    <FieldLabel>Password</FieldLabel>
                                    <Input
                                        aria-invalid={fieldState.invalid}
                                        placeholder="Password" type="password" {...field} />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />

                        <div className="flex items-center justify-between">
                            <Link
                                href="/forgot-password"
                                className="text-sm   hover:text-red-500 transition-colors"
                            >
                                Forgot password?
                            </Link>
                        </div>

                        <Button type="submit" disabled={isLoading}>
                            {isLoading ? "Logging in..." : "Login"}
                        </Button>

                        <div className="relative flex py-2 items-center">
                            <div className="flex-grow border-t border-muted"></div>
                            <span className="flex-shrink mx-4 text-muted-foreground text-xs uppercase">Or continue with</span>
                            <div className="flex-grow border-t border-muted"></div>
                        </div>

                        <div className="w-full flex justify-center min-h-[44px]">
                            <div ref={googleButtonRef} />
                        </div>

                        <p className="text-center text-sm text-muted-foreground">
                            Don't have an account?{" "}
                            <Link href="/register" className="text-primary hover:text-red-500  hover:underline">
                                Register
                            </Link>
                        </p>
                    </FieldGroup>

                </form>
            </CardContent>
        </Card>
    );
}