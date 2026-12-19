import { createFileRoute, Link } from "@tanstack/react-router";
import { TriangleAlert } from "lucide-react";

import { Logo } from "@/components/landing/Logo";
import { SignInButtons } from "@/integrations/auth/auth-controls";

export const Route = createFileRoute("/auth-error")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { error?: string; error_description?: string } => {
    const error = search["error"];
    const description = search["error_description"];
    return {
      ...(typeof error === "string" && error ? { error } : {}),
      ...(typeof description === "string" && description ? { error_description: description } : {}),
    };
  },
  head: () => ({
    meta: [
      { title: "Sign-in didn't complete — Stock Flow" },
      {
        name: "description",
        content: "Your Stock Flow sign-in didn't complete. Please try again.",
      },
      { property: "og:title", content: "Sign-in didn't complete — Stock Flow" },
      {
        property: "og:description",
        content: "Your Stock Flow sign-in didn't complete. Please try again.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AuthError,
});

function AuthError() {
  const { error, error_description: detail } = Route.useSearch();
  const message =
    error === "access_denied"
      ? "This account can't use Stock Flow."
      : "Something went wrong while signing in. Please try again.";

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex h-16 max-w-6xl items-center px-5 sm:px-8">
          <Link to="/" aria-label="Stock Flow home">
            <Logo />
          </Link>
        </div>
      </header>
      <main className="flex flex-1 items-center justify-center px-5 py-16">
        <div className="w-full max-w-md text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-full bg-signal text-signal-foreground">
            <TriangleAlert className="size-6" />
          </span>
          <h1 className="mt-6 text-2xl font-bold tracking-tight">Sign-in didn't complete</h1>
          <p className="mt-3 text-muted-foreground">{message}</p>
          {detail ? (
            <p className="mt-4 rounded-md border border-border bg-card px-4 py-3 text-sm text-muted-foreground">
              {detail}
            </p>
          ) : null}
          <SignInButtons
            locale="en"
            callbackURL="/dashboard"
            errorCallbackURL="/auth-error"
            showSignUp={false}
            placement="hero"
            className="mt-8"
          />
        </div>
      </main>
    </div>
  );
}
