import {
    Button,
    TextInput,
    PasswordInput,
    Select,
    Stack,
    Paper,
    Title,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { notifications } from "@mantine/notifications";
import { useMutation } from "@apollo/client/react";
import {
    LoginDocument,
    RegisterDocument,
} from "../../generated/graphql";
import type { Role } from "../../generated/graphql";

import { CombinedGraphQLErrors } from "@apollo/client/errors";
import { useNavigate } from "react-router-dom";

type AuthMode = "login" | "register";

interface AuthFormProps {
    mode: AuthMode;
    onSuccess?: () => void;
}

interface AuthFormValues {
    email: string;
    password: string;
    role: Role;
}

export function AuthForm({ mode }: AuthFormProps) {
    const navigate = useNavigate();

    const [loginMutation, { loading: loginLoading }] =
        useMutation(LoginDocument, {
            errorPolicy: "all",
        });

    const [registerMutation, { loading: registerLoading }] =
        useMutation(RegisterDocument, {
            errorPolicy: "all",
        });

    const loading = mode === "login" ? loginLoading : registerLoading;

    const form = useForm<AuthFormValues>({
        initialValues: {
            email: "",
            password: "",
            role: "USER",
        },

        validate: {
            email: (value) =>
                /^\S+@\S+\.\S+$/.test(value)
                    ? null
                    : "Enter a valid email",

            password: (value) =>
                value.length >= 6
                    ? null
                    : "Password must be at least 6 characters",

            role: (value) =>
                value === "ADMIN" || value === "USER"
                    ? null
                    : "Invalid role",
        },
    });

    const handleSubmit = async (values: AuthFormValues) => {
        if (mode === "login") {
            const result = await loginMutation({
                variables: {
                    input: {
                        email: values.email,
                        password: values.password,
                        role: values.role,
                    },
                },
            });

            console.log("LOGIN RESULT:", result);

            // 🔴 Handle errors
            if (result.error) {
                let message = "Something went wrong";

                if (result.error instanceof CombinedGraphQLErrors) {
                    message = result.error.errors?.[0]?.message || message;
                } else {
                    message = result.error.message;
                }

                notifications.show({
                    title: "Login Failed",
                    message,
                    color: "red",
                });
                return;
            }

            // ✅ Correct typed access (NO TS ERROR)
            if (!result.data?.login) {
                notifications.show({
                    title: "Login Failed",
                    message: "Invalid response from server",
                    color: "red",
                });
                return;
            }

            notifications.show({
                title: "Login Successful",
                message: "Welcome back!",
                color: "green",
            });

            form.reset();
            navigate("/dashboard", { replace: true });
            return;
        }

        // ================= REGISTER =================
        const result = await registerMutation({
            variables: {
                input: {
                    email: values.email,
                    password: values.password,
                    role: values.role,
                },
            },
        });

        if (result.error) {
            let message = "Something went wrong";

            if (result.error instanceof CombinedGraphQLErrors) {
                message = result.error.errors?.[0]?.message || message;
            } else {
                message = result.error.message;
            }

            notifications.show({
                title: "Registration Failed",
                message,
                color: "red",
            });
            return;
        }

        if (!result.data?.register) {
            notifications.show({
                title: "Registration Failed",
                message: "Invalid response from server",
                color: "red",
            });
            return;
        }

        notifications.show({
            title: "Login Successful",
            message: "Welcome back!",
            color: "green",
        });

        // Small delay to ensure React state + cookie settle
        navigate("/dashboard", { replace: true });
        form.reset();
        return;
    };

    return (
        <Paper shadow="md" radius="md" p="xl" withBorder maw={420} mx="auto">
            <Title order={2} mb="md" ta="center">
                {mode === "login" ? "Login" : "Register"}
            </Title>

            <form onSubmit={form.onSubmit(handleSubmit)}>
                <Stack>
                    <TextInput
                        label="Email"
                        placeholder="Enter your email"
                        required
                        {...form.getInputProps("email")}
                    />

                    <PasswordInput
                        label="Password"
                        placeholder="Enter your password"
                        required
                        {...form.getInputProps("password")}
                    />

                    <Select
                        label="Role"
                        placeholder="Select role"
                        data={[
                            { value: "USER", label: "User" },
                            { value: "ADMIN", label: "Admin" },
                        ]}
                        required
                        {...form.getInputProps("role")}
                    />

                    <Button type="submit" loading={loading} fullWidth>
                        {mode === "login" ? "Login" : "Register"}
                    </Button>
                </Stack>
            </form>
        </Paper>
    );
}