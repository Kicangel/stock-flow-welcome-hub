import { createFileRoute, redirect } from "@tanstack/react-router";
import { PackageCheck } from "lucide-react";

import { Logo } from "@/components/landing/Logo";
import { AccountControls } from "@/integrations/auth/auth-controls";
import { lovable } from "@/integrations/lovable-client";

export const Route = createFileRoute("/dashboard")({
  beforeLoad: ({ context }) => {
    if (!context.session) throw redirect({ to: "/" });
  },
  head: () => ({
    meta: [
      { title: "내 재고 — Stock Flow" },
      { name: "description", content: "Stock Flow에 로그인한 뒤 처음 만나는 화면입니다." },
      { property: "og:title", content: "내 재고 — Stock Flow" },
      { property: "og:description", content: "Stock Flow에 로그인한 뒤 처음 만나는 화면입니다." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const { data: session } = lovable.auth.useSession();
  const user = session?.user;
  const name = user?.name || user?.email;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto grid h-16 max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 sm:px-8">
          <Logo />
          <AccountControls locale="ko" />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <span className="grid size-12 place-items-center rounded-md bg-accent text-accent-foreground">
            <PackageCheck className="size-6" />
          </span>
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            {name ? `${name}님, 환영합니다` : "환영합니다"}
          </h1>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            계정이 준비됐습니다. 이제 이 화면에서 상품을 등록하고 재고를 관리하게 됩니다.
          </p>
          {user?.email ? (
            <p className="mt-8 inline-flex max-w-full items-center gap-2 rounded-md border border-border bg-card px-4 py-3 text-sm">
              <span className="shrink-0 text-muted-foreground">로그인 계정</span>
              <span className="min-w-0 truncate font-mono">{user.email}</span>
            </p>
          ) : null}
        </div>
      </main>
    </div>
  );
}
