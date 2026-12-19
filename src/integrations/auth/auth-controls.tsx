// Created by the Lovable Auth integration. Restyle these controls in this
// file to fit the app, and render them wherever the app needs them. Keep each
// lovable.auth call written inside its button's onClick, before any await, so
// the browser allows its popup.
import { Link, useRouter } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState, type ReactElement } from "react";

import { Button } from "@/components/ui/button";
import { lovable } from "@/integrations/lovable-client";
import { cn } from "@/lib/utils";

type AuthOutcome = Promise<{ error: Error | null }>;

// Shows a failed sign-in, sign-up or sign-out, and reloads the route data
// after one that succeeded.
function useSettle(setError: (message: string | null) => void): (pending: AuthOutcome) => void {
  const router = useRouter();
  const settle = async (pending: AuthOutcome): Promise<void> => {
    const result = await pending;
    if (result.error !== null) {
      setError("We couldn't complete sign-in. Please try again in a moment.");
      return;
    }
    setError(null);
    await router.invalidate();
  };
  return (pending) => {
    void settle(pending);
  };
}

// Where the buttons sit: the sticky header, the hero, or the dark closing band.
type Placement = "header" | "hero" | "band";

type SignInButtonsProps = {
  // The app page to land on after signing in.
  callbackURL?: string;
  // The route that shows these controls, where a failed sign-in returns.
  errorCallbackURL?: string;
  // The app's language, passed on to the hosted pages.
  locale: string;
  // Off when the app offers social sign-in only: the start button then signs in,
  // which also creates the account for a first-time visitor.
  showSignUp?: boolean;
  placement?: Placement;
  className?: string;
};

const wrapClass: Record<Placement, string> = {
  header: "relative flex items-center gap-2",
  hero: "flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap",
  band: "flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap",
};

const startClass: Record<Placement, string> = {
  header: "hidden sm:inline-flex",
  hero: "h-12 w-full px-7 text-base sm:w-auto",
  band: "h-12 bg-signal px-7 text-base text-signal-foreground hover:bg-signal/90",
};

const signInClass: Record<Placement, string> = {
  header: "",
  hero: "h-12 w-full px-7 text-base sm:w-auto",
  band: "h-12 border-ink-border bg-transparent px-7 text-base text-ink-foreground hover:bg-ink-border hover:text-ink-foreground",
};

const errorClass: Record<Placement, string> = {
  header:
    "absolute right-0 top-full mt-3 w-64 rounded-md border border-border bg-card p-3 text-sm text-warn shadow-lift",
  hero: "w-full text-center text-sm text-warn",
  band: "w-full text-sm text-signal",
};

// Start and Sign in for signed-out visitors; a link into the app once signed in.
// Both open the hosted pages without loginMethod or loginHint, so visitors pick
// their sign-in method there.
export function SignInButtons({
  callbackURL = "/",
  errorCallbackURL = "/",
  locale,
  showSignUp = true,
  placement = "hero",
  className,
}: SignInButtonsProps): ReactElement {
  const { data: session } = lovable.auth.useSession();
  const [error, setError] = useState<string | null>(null);
  const settle = useSettle(setError);
  const options = { callbackURL, errorCallbackURL, locale };
  const large = placement !== "header";

  if (session?.user) {
    return (
      <div className={cn(wrapClass[placement], className)}>
        <Button
          asChild
          size={large ? "lg" : "sm"}
          className={cn(startClass[placement], "inline-flex")}
        >
          <Link to="/dashboard">
            Go to my inventory
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className={cn(wrapClass[placement], className)}>
      {large ? null : (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => {
            settle(lovable.auth.signIn(options));
          }}
        >
          Sign in
        </Button>
      )}
      <Button
        type="button"
        size={large ? "lg" : "sm"}
        className={startClass[placement]}
        onClick={() => {
          if (showSignUp) {
            settle(lovable.auth.signUp(options));
          } else {
            settle(lovable.auth.signIn(options));
          }
        }}
      >
        Start for free
        {large ? <ArrowRight className="size-4" /> : null}
      </Button>
      {large ? (
        <Button
          type="button"
          size="lg"
          variant="outline"
          className={signInClass[placement]}
          onClick={() => {
            settle(lovable.auth.signIn(options));
          }}
        >
          Sign in
        </Button>
      ) : null}
      {error !== null && (
        <p role="alert" className={errorClass[placement]}>
          {error}
        </p>
      )}
    </div>
  );
}

type AccountControlsProps = {
  // The app's language, passed on to the hosted account page.
  locale: string;
  className?: string;
};

// The signed-in user with Manage account and Sign out. Renders nothing while
// signed out.
export function AccountControls({
  locale,
  className = "relative flex items-center gap-2",
}: AccountControlsProps): ReactElement | null {
  const { data: session } = lovable.auth.useSession();
  const [error, setError] = useState<string | null>(null);
  const settle = useSettle(setError);
  const user = session?.user;
  if (!user) return null;

  return (
    <div className={className}>
      {user.image && (
        <img src={user.image} alt="" className="size-8 shrink-0 rounded-full object-cover" />
      )}
      <span className="hidden max-w-48 truncate text-sm font-medium sm:block">
        {user.name || user.email || "Signed in"}
      </span>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => {
          const result = lovable.auth.openAccount({ locale });
          setError(result.error ? "We couldn't open account settings." : null);
        }}
      >
        Manage account
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => {
          settle(lovable.auth.signOut({ callbackURL: "/" }));
        }}
      >
        Sign out
      </Button>
      {error !== null && (
        <p
          role="alert"
          className="absolute right-0 top-full mt-3 w-64 rounded-md border border-border bg-card p-3 text-sm text-warn shadow-lift"
        >
          {error}
        </p>
      )}
    </div>
  );
}
