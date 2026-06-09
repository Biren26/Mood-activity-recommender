"use client";

import { SignUpSchema } from "@/app/schemas/auth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldGroup, Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

export default function Sign_Up(){
    const form = useForm({
        resolver: zodResolver(SignUpSchema),
        defaultValues:{
            email:"",
            name:"",
            password:"",
        },
    });
    
    return(
        <Card>
            <CardHeader>
                <CardTitle></CardTitle>
            </CardHeader>
            <CardContent>
                <form>
                    <FieldGroup>
                        <Controller 
                            name="name"
                            control={form.control}
                            render={({ field, fieldState }) =>(
                                <Field>
                                    <FieldLabel>Full Name</FieldLabel>
                                    <Input placeholder="Biren Rawat" {...field} />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                    </FieldGroup>
                    
                </form>
            </CardContent>
        </Card>
    );
}