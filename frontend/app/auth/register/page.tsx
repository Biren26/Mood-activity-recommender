"use client";

import { SignUpSchema } from "@/schemas/signUp";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldGroup, Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { X } from "lucide-react";
import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import { Button, buttonVariants } from "@/components/ui/button";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { registerUser } from "@/services/authService"; 


export default function Sign_Up(){
    const router = useRouter();
    const [serverError, setServerError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const form = useForm({
        resolver: zodResolver(SignUpSchema),
        mode: "onChange",
        defaultValues:{
            email:"",
            name:"",
            password:"",
            confirmPassword:"",
        },
    });

        const onSubmit = async (data) => {
        setServerError(null);
        setIsLoading(true);

        try {
            await registerUser({
                name: data.name,
                email: data.email,
                password: data.password,
            });
            router.push("/");   // redirect on success
        } catch (err: any) {
            // FastAPI sends error as { detail: "..." }
            setServerError(err.response?.data?.detail || "Registration failed. Try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return(
        <Card className="relative">
            <CardHeader>
               
                <Link
                    href="/"
                    className={buttonVariants({
                    variant:"ghost",
                        size: "icon" ,
                        className: 
                        "absolute top-0 right-0  hover:text-white hover:bg-red-500 dark:hover:text-white dark:hover:bg-red-500 transition-colors"
                    })}
                >
                  <X className='h-6 w-6' />
                </Link>
                <CardTitle>Create an account</CardTitle>
                <CardDescription>Create an account to get started</CardDescription>
            </CardHeader>
            <CardContent>
                {serverError && (
                    <p className="text-sm text-red-500 mb-4">{serverError}</p>
                )}
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <FieldGroup>
                        <Controller 
                            name="name"
                            control={form.control}
                            render={({ field, fieldState }) =>(
                                <Field>
                                    <FieldLabel>Username</FieldLabel>
                                    <Input
                                    aria-invalid={fieldState.invalid}
                                    placeholder="Username" {...field} />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />

                        <Controller 
                            name="email"
                            control={form.control}
                            render={({ field, fieldState }) =>(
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
                            render={({ field, fieldState }) =>(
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

                        <Controller 
                            name="confirmPassword"
                            control={form.control}
                            render={({ field, fieldState }) =>(
                                <Field>
                                    <FieldLabel>Confirm Password</FieldLabel>
                                    <Input 
                                    aria-invalid={fieldState.invalid}
                                    placeholder="Confirm Password" type="password" {...field} />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />

                        <Button type="submit" disabled={isLoading}>
                            {isLoading ? "Creating account..." : "Sign up"}
                        </Button>
                            
                    </FieldGroup>
                    
                </form>
            </CardContent>
        </Card>
    );
}