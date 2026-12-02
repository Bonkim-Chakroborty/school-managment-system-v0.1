"use client";

import Link from "next/link";
import { AlertTriangle } from "lucide-react";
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

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { language, t } = useLanguage();
  const copy = t.pages.error;
  const fontClass = language === "bn" ? "font-bangla" : "font-sans";

  const truncatedMessage =
    error.message.length > 240
      ? `${error.message.slice(0, 237)}...`
      : error.message || copy.fallbackMessage;

  return (
    <div
      className={cn(
        "flex min-h-screen items-center justify-center bg-background p-4",
        fontClass
      )}
    >
      <Card className="w-full max-w-md border">
        <CardHeader className="space-y-1">
          <div className="flex items-center gap-2 text-destructive">
            <AlertTriangle className="h-5 w-5 shrink-0" />
            <CardTitle className="text-lg">{copy.title}</CardTitle>
          </div>
          <CardDescription>{copy.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <pre className="max-h-40 overflow-auto rounded-md border bg-muted p-3 text-xs text-muted-foreground whitespace-pre-wrap break-words">
            {truncatedMessage}
          </pre>
        </CardContent>
        <CardFooter className="flex items-center justify-end gap-2">
          <Button variant="outline" asChild>
            <Link href="/">{copy.goHome}</Link>
          </Button>
          <Button onClick={reset}>{copy.tryAgain}</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
