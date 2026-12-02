"use client";

import Link from "next/link";
import { FileQuestion } from "lucide-react";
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

export function NotFoundContent() {
  const { language, t } = useLanguage();
  const copy = t.pages.notFound;
  const fontClass = language === "bn" ? "font-bangla" : "font-sans";

  return (
    <div
      className={cn(
        "flex min-h-screen items-center justify-center bg-background p-4",
        fontClass
      )}
    >
      <Card className="w-full max-w-md border text-center">
        <CardHeader className="items-center space-y-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border bg-muted text-muted-foreground">
            <FileQuestion className="h-6 w-6" />
          </div>
          <CardTitle className="text-2xl font-semibold tracking-tight tabular-nums">
            {copy.title}
          </CardTitle>
          <CardDescription>{copy.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">{copy.hint}</p>
        </CardContent>
        <CardFooter className="flex justify-center gap-2">
          <Button variant="outline" asChild>
            <Link href="/dashboard">{copy.openDashboard}</Link>
          </Button>
          <Button asChild>
            <Link href="/">{copy.backHome}</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
