import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BellRing,
  ClipboardList,
  History,
  ScanBarcode,
  Store,
  Warehouse,
} from "lucide-react";

import { Logo } from "@/components/landing/Logo";
import { StockPreview } from "@/components/landing/StockPreview";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const title = "Stock Flow — 쇼핑몰 재고를 한 화면에서";
const description =
  "여러 판매 채널과 창고에 흩어진 재고를 한곳에 모으고, 입출고 기록과 재주문 알림으로 품절과 과재고를 줄이세요.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Welcome,
});

const features = [
  {
    icon: Store,
    title: "판매 채널 재고 통합",
    body: "스토어마다 따로 적던 수량을 하나로 모읍니다. 한 곳에서 팔리면 나머지 채널의 재고도 함께 맞춰집니다.",
  },
  {
    icon: ScanBarcode,
    title: "바코드 입출고",
    body: "휴대폰 카메라로 바코드를 찍으면 입고와 출고가 바로 기록됩니다. 엑셀에 다시 옮겨 적을 필요가 없습니다.",
  },
  {
    icon: BellRing,
    title: "재주문 알림",
    body: "품목마다 안전 재고를 정해 두면, 수량이 그 아래로 떨어지기 전에 먼저 알려 드립니다.",
  },
  {
    icon: Warehouse,
    title: "창고·위치별 관리",
    body: "본사 창고, 외부 물류센터, 매장 진열까지. 어떤 상품이 어디에 몇 개 있는지 위치 단위로 확인합니다.",
  },
  {
    icon: History,
    title: "변경 이력 추적",
    body: "누가, 언제, 왜 수량을 바꿨는지 모두 남습니다. 실사 때 숫자가 맞지 않아도 원인을 바로 찾을 수 있습니다.",
  },
  {
    icon: ClipboardList,
    title: "재고 실사",
    body: "실사 목록을 만들어 팀원에게 나눠 주고, 센 수량과 장부 수량의 차이를 한 번에 정리합니다.",
  },
];

const steps = [
  {
    no: "01",
    title: "상품 목록 올리기",
    body: "쓰던 엑셀 파일을 그대로 올리면 품목과 현재 수량이 등록됩니다.",
  },
  {
    no: "02",
    title: "입출고 기록하기",
    body: "들어오고 나가는 상품을 바코드로 찍거나 직접 입력해 기록합니다.",
  },
  {
    no: "03",
    title: "알림 받고 발주하기",
    body: "부족해지는 품목을 알림으로 받고, 필요한 수량만큼 제때 발주합니다.",
  },
];

const faqs = [
  {
    q: "지금 엑셀로 관리하고 있는데 옮기기 어렵지 않나요?",
    a: "쓰고 계신 엑셀 파일을 올리면 품목명, 옵션, 수량이 그대로 등록됩니다. 처음부터 다시 입력하지 않아도 됩니다.",
  },
  {
    q: "바코드 스캐너를 따로 사야 하나요?",
    a: "아니요. 휴대폰 카메라로 바코드를 읽을 수 있습니다. 이미 쓰고 있는 스캐너가 있다면 그대로 연결해 쓸 수 있습니다.",
  },
  {
    q: "직원 여러 명이 함께 쓸 수 있나요?",
    a: "팀원을 초대해 함께 쓸 수 있고, 사람마다 볼 수 있는 창고와 할 수 있는 작업을 따로 정할 수 있습니다.",
  },
  {
    q: "창고가 여러 곳이어도 되나요?",
    a: "창고와 매장을 원하는 만큼 등록하고, 위치별 수량과 창고 간 이동을 함께 관리할 수 있습니다.",
  },
];

function Welcome() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto grid h-16 max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 sm:px-8 md:grid-cols-[auto_minmax(0,1fr)_auto]">
          <a href="#top" aria-label="Stock Flow 홈">
            <Logo />
          </a>
          <nav aria-label="주요 메뉴" className="hidden justify-center gap-8 text-sm md:flex">
            {[
              ["#features", "기능"],
              ["#how", "시작 방법"],
              ["#faq", "자주 묻는 질문"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              로그인
            </Button>
            <Button size="sm" className="hidden sm:inline-flex">
              무료로 시작하기
            </Button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden">
          <div aria-hidden="true" className="bg-shelf-grid absolute inset-0" />
          <div className="relative mx-auto max-w-6xl px-5 pb-24 pt-16 sm:px-8 sm:pt-24">
            <div className="mx-auto max-w-3xl text-center">
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground">
                <span className="size-1.5 rounded-full bg-signal" />
                온라인 쇼핑몰을 위한 재고 관리
              </p>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.15] tracking-tight text-balance sm:text-6xl">
                흩어진 재고,
                <br />
                <span className="text-primary">한 화면</span>에서 끝내세요
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
                여러 스토어와 창고의 수량을 하나로 모으고, 입출고는 바코드로 기록하세요. 품절되기
                전에 Stock Flow가 먼저 알려 드립니다.
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button size="lg" className="h-12 w-full px-7 text-base sm:w-auto">
                  무료로 시작하기
                  <ArrowRight className="size-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 w-full px-7 text-base sm:w-auto"
                >
                  로그인
                </Button>
              </div>
            </div>

            <div className="mt-16 sm:mt-20">
              <StockPreview />
            </div>
          </div>
        </section>

        <section id="features" className="scroll-mt-16 border-t border-border bg-card">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-widest text-signal-foreground">
                <span className="mr-2 inline-block h-2 w-6 bg-signal align-middle" />
                기능
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                재고 숫자를 믿을 수 있게 만드는 여섯 가지
              </h2>
            </div>
            <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => (
                <article key={f.title} className="bg-card p-7">
                  <span className="grid size-10 place-items-center rounded-md bg-accent text-accent-foreground">
                    <f.icon className="size-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="how" className="scroll-mt-16 border-t border-border">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-widest text-signal-foreground">
                <span className="mr-2 inline-block h-2 w-6 bg-signal align-middle" />
                시작 방법
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                세 단계면 오늘부터 쓸 수 있습니다
              </h2>
            </div>
            <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
              {steps.map((s) => (
                <li key={s.no} className="border-t-2 border-foreground pt-6">
                  <span className="font-mono text-sm font-bold text-primary">{s.no}</span>
                  <h3 className="mt-3 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="faq" className="scroll-mt-16 border-t border-border bg-card">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="font-mono text-xs font-medium tracking-widest text-signal-foreground">
                <span className="mr-2 inline-block h-2 w-6 bg-signal align-middle" />
                자주 묻는 질문
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                시작하기 전에 궁금한 것들
              </h2>
            </div>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`faq-${i}`}>
                  <AccordionTrigger className="text-left text-base font-semibold">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="bg-ink text-ink-foreground">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-5 py-20 sm:px-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                품절 문자 대신, 재주문 알림을 받으세요
              </h2>
              <p className="mt-4 text-ink-muted">
                계정을 만들고 상품 목록만 올리면 바로 시작할 수 있습니다.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button
                size="lg"
                className="h-12 bg-signal px-7 text-base text-signal-foreground hover:bg-signal/90"
              >
                무료로 시작하기
                <ArrowRight className="size-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-12 border-ink-border bg-transparent px-7 text-base text-ink-foreground hover:bg-ink-border hover:text-ink-foreground"
              >
                로그인
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:px-8">
          <Logo className="text-foreground" />
          <p>© 2026 Stock Flow</p>
        </div>
      </footer>
    </div>
  );
}
