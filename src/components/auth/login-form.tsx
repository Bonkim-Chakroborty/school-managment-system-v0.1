"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { useTheme } from "next-themes";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Globe,
  Loader2,
  Moon,
  School,
  Sun,
} from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "@/components/providers/language-provider";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

interface LoginValues {
  email: string;
  password: string;
}

function resolveSafeCallbackUrl(rawUrl: string | null): string {
  if (!rawUrl) {
    return "/dashboard";
  }
  if (rawUrl.startsWith("/") && !rawUrl.startsWith("//") && rawUrl !== "/login") {
    return rawUrl;
  }
  return "/dashboard";
}

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setTheme, resolvedTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [showPassword, setShowPassword] = React.useState(false);
  const [authError, setAuthError] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const fontClass = language === "bn" ? "font-bangla" : "font-sans";
  const authCopy = t.auth;

  const loginSchema = React.useMemo(
    () =>
      z.object({
        email: z
          .string()
          .trim()
          .min(1, { message: authCopy.emailRequired })
          .email({ message: authCopy.emailInvalid }),
        password: z.string().min(1, { message: authCopy.passwordRequired }),
      }),
    [authCopy.emailRequired, authCopy.emailInvalid, authCopy.passwordRequired]
  );

  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const callbackUrl = resolveSafeCallbackUrl(searchParams.get("callbackUrl"));

  async function onSubmit(values: LoginValues) {
    setAuthError(null);
    setIsSubmitting(true);

    try {
      const result = await signIn("credentials", {
        email: values.email.trim().toLowerCase(),
        password: values.password,
        redirect: false,
      });

      if (!result || result.error || !result.ok) {
        setAuthError(authCopy.invalidCredentials);
        toast.error(authCopy.invalidCredentials);
        return;
      }

      toast.success(authCopy.loginSuccess);
      router.push(callbackUrl);
      router.refresh();
    } catch {
      setAuthError(authCopy.unexpectedError);
      toast.error(authCopy.unexpectedError);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div
      className={cn(
        "flex min-h-screen flex-col bg-background text-foreground",
        fontClass
      )}
    >
      <header className="border-b bg-background">
        <div className="container flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-base font-semibold tracking-tight whitespace-nowrap"
          >
            <School className="h-5 w-5 shrink-0" />
            <span>{t.sidebar.schoolName}</span>
          </Link>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setLanguage(language === "en" ? "bn" : "en")}
              aria-label={t.header.selectLanguage}
              className="gap-1.5 px-2.5 whitespace-nowrap"
            >
              <Globe className="h-4 w-4" />
              <span className="text-xs font-medium">
                {language === "bn" ? "বাং" : "EN"}
              </span>
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={t.header.selectTheme}
              onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              }
            >
              <Sun className="h-4 w-4 dark:hidden" />
              <Moon className="hidden h-4 w-4 dark:block" />
            </Button>
          </div>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center p-4 sm:p-6">
        <Card className="w-full max-w-md border shadow-none">
          <CardHeader className="space-y-1.5">
            <p className="text-xs font-medium text-muted-foreground">
              {authCopy.portalBadge}
            </p>
            <CardTitle className="text-2xl font-semibold tracking-tight">
              {authCopy.loginTitle}
            </CardTitle>
            <CardDescription>{authCopy.loginSubtitle}</CardDescription>
          </CardHeader>

          <CardContent>
            {authError && (
              <div
                role="alert"
                className="mb-4 flex items-start gap-2.5 rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-sm text-destructive"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-4"
                noValidate
              >
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{authCopy.emailLabel}</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          autoComplete="email"
                          placeholder={authCopy.emailPlaceholder}
                          disabled={isSubmitting}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{authCopy.passwordLabel}</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            type={showPassword ? "text" : "password"}
                            autoComplete="current-password"
                            placeholder={authCopy.passwordPlaceholder}
                            disabled={isSubmitting}
                            className="pr-10"
                            {...field}
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={
                              showPassword
                                ? authCopy.hidePassword
                                : authCopy.showPassword
                            }
                            className="absolute right-0 top-0 h-9 w-9 text-muted-foreground hover:text-foreground"
                          >
                            {showPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </Button>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      {authCopy.signingIn}
                    </>
                  ) : (
                    authCopy.signInButton
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>

          <CardFooter className="border-t pt-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {authCopy.backToHome}
            </Link>
          </CardFooter>
        </Card>
      </main>
    </div>
  );
}
