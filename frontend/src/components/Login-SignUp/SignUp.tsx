import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { CircleAlertIcon, EyeIcon, EyeOffIcon, XIcon } from "lucide-react";

import { useNavigate } from "react-router-dom"


import { getRegister } from "../../apis/Auth";
import type { RegisterResponse } from "../../types/types";
import { useAuth } from "../../hooks/useAuth";
import axios from "axios";

const formSchema = z.object({
  fullname: z.string(),
  email: z.email(),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters!")
})

export default function SignUp() {
  const { setAuth } = useAuth();

  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = React.useState("");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullname: "",
      email: "",
      password: "",
    },
  })

  async function onSubmit(data: z.infer<typeof formSchema>) {
    setErrorMsg("");
    console.log(data);
    const fullname = data.fullname;
    const email = data.email;
    const password = data.password;
    try {
      const respone = await getRegister({ fullname, email, password });
      const data: RegisterResponse = respone?.data;

      setAuth(data);

      if (!data.user.verified) {
        navigate("/verify");
      }

      navigate("/");

    } catch (error) {
      if (axios.isAxiosError(error)) {
        const data: RegisterResponse | undefined = error.response?.data;
        if (error.response?.status === 403) {
          if (data) {
            setAuth(data);
            return navigate("/verify");
          }
        }

        setErrorMsg(
          data?.message || "Unable to sign up. Please check your details and try again."
        );
      } else {
        setErrorMsg("Unable to sign up. Please try again.");
      }
    }
  }

  const [showPassword, setShowPassword] = React.useState(false);
  const handleToggle = () => {
    setShowPassword((current) => !current);
  }

  return (
    <div className="w-full h-dvh flex justify-center items-center">
      <Card className="w-full sm:max-w-md">
        <CardHeader>
          <CardTitle>Sign Up</CardTitle>
        </CardHeader>
        <CardContent>
          {errorMsg && (
            <Alert variant="destructive" className="mb-4">
              <CircleAlertIcon />
              <AlertTitle>Sign-up failed</AlertTitle>
              <AlertDescription>{errorMsg}</AlertDescription>
              <AlertAction>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  aria-label="Dismiss error"
                  onClick={() => setErrorMsg("")}
                >
                  <XIcon />
                </Button>
              </AlertAction>
            </Alert>
          )}
          <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="fullname"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-demo-fullname">
                      Full name
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-rhf-demo-fullname"
                      aria-invalid={fieldState.invalid}
                      placeholder="Enter your full name"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="email"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-demo-login">
                      Email
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-rhf-demo-login"
                      aria-invalid={fieldState.invalid}
                      placeholder="example@gmail.com"
                    />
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
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-demo-password">
                      Password
                    </FieldLabel>
                    <InputGroup className="bg-background">
                      <InputGroupInput
                        {...field}
                        id="form-rhf-demo-password"
                        placeholder="Enter your password"
                        type={showPassword ? "text" : "password"}
                        aria-invalid={fieldState.invalid}
                      />
                      <InputGroupAddon align="inline-end">
                        <InputGroupButton
                          aria-label={showPassword ? "Hide password" : "Show password"}
                          onClick={handleToggle}
                          size="icon-xs"
                        >
                          {showPassword ? (
                            <EyeOffIcon aria-hidden="true" />
                          ) : (
                            <EyeIcon aria-hidden="true" />
                          )}
                        </InputGroupButton>
                      </InputGroupAddon>
                    </InputGroup>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter>
          <Field orientation="horizontal">
            <Button type="button" variant="outline" onClick={() => form.reset()}>
              Reset
            </Button>
            <Button type="submit" form="form-rhf-demo">
              Sign Up
            </Button>
          </Field>
        </CardFooter>
      </Card>
    </div>
  )
}
