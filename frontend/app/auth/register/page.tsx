"use client";

import { SignUpSchema } from "@/app/schemas/signUp";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldGroup, Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { X } from "lucide-react";
import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import { Button, buttonVariants } from "@/components/ui/button";


export default function Sign_Up(){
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

    const onSubmit = (data) => {
        console.log(data);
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

                        <Button type="submit">Sign up</Button>
                    </FieldGroup>
                    
                </form>
            </CardContent>
        </Card>
    );
}