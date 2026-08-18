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
import { getCurrentUser, loginUser } from "@/services/authService";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

//login schema type
type LoginFormValues = {
    email: string;
    password: string;
};


//login function
export default function Sign_Up() {
    const router = useRouter();
    const { setUser } = useAuth();
    const [serverError, setServerError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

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