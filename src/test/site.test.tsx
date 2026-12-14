import { readFileSync } from "node:fs";
import path from "node:path";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AppRoutes } from "../App";
import { legacyPaths, siteRoutes } from "../routes";
import { LeadForm } from "../components/site/LeadForm";
import { PracticeDemo } from "../components/site/PracticeDemo";
import { APP_URL } from "../lib/site";

const renderAt = (p: string) => render(<MemoryRouter initialEntries={[p]}><AppRoutes /></MemoryRouter>);

describe("routes", () => {
  it.each(siteRoutes.map((r) => r.path))("renders %s with a single h1", (p) => {
    const { container } = renderAt(p);
    expect(container.querySelectorAll("h1")).toHaveLength(1);
  });

  it("gives every route its own title and description", () => {
    expect(new Set(siteRoutes.map((r) => r.title)).size).toBe(siteRoutes.length);
    siteRoutes.forEach((r) => expect(r.description.length).toBeGreaterThan(60));
  });

  it("renders the 404 page for unknown and old product paths", () => {
    renderAt("/pms");
    expect(screen.getByRole("heading", { level: 1, name: "Такой страницы нет" })).toBeInTheDocument();
  });

  it("no longer advertises the hotel software", () => {
    for (const r of siteRoutes) {
      const { container, unmount } = renderAt(r.path);
      expect(container.textContent).not.toMatch(/шахматк|PMS|CRM/);
      unmount();
    }
  });

  it("sends «Начать учиться» straight to the Academy app", () => {
    renderAt("/academy");
    const links = screen.getAllByRole("link", { name: /Начать учиться/ });
    expect(links.length).toBeGreaterThan(1);
    links.forEach((a) => expect(a).toHaveAttribute("href", APP_URL));
  });

  it("home offers three separate paths, each to its own page", () => {
    renderAt("/");
    const main = screen.getByRole("main");
    for (const [name, href] of [["Об Академии", "/academy"], ["О Работе", "/talent"], ["Для партнёров", "/partners"]] as const) {
      expect(within(main).getByRole("link", { name: new RegExp(name) })).toHaveAttribute("href", href);
    }
  });

  it("keeps partner content off learner and job-seeker pages", () => {
    for (const p of ["/academy", "/talent"]) {
      const { container, unmount } = renderAt(p);
      expect(container.querySelector("#contact")).toBeNull();
      unmount();
    }
  });

  it("partner hub links to hotels and to colleges", () => {
    renderAt("/partners");
    expect(screen.getByRole("link", { name: /Для отелей и ресторанов/ })).toHaveAttribute("href", "/employers");
    expect(screen.getByRole("link", { name: /Для колледжей и вузов/ })).toHaveAttribute("href", "/education");
  });

  it("marks Talent as in development", () => {
    renderAt("/talent");
    expect(screen.getAllByText("В разработке").length).toBeGreaterThan(0);
  });
});

describe("redirects", () => {
  it("sends every old product path to the home page", () => {
    const file = readFileSync(path.resolve(__dirname, "../../public/_redirects"), "utf8");
    for (const p of legacyPaths) expect(file).toContain(`${p} / 301`);
    for (const r of siteRoutes) expect(file).not.toMatch(new RegExp(`^${r.path} `, "m"));
  });
});

describe("PracticeDemo", () => {
  it("shows a review for the chosen answer", () => {
    render(<PracticeDemo />);
    expect(screen.getByText("Разбор появится здесь")).toBeInTheDocument();
    const buttons = screen.getAllByRole("button");
    fireEvent.click(buttons[1]);
    expect(buttons[1]).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Сильный ответ")).toBeInTheDocument();
    fireEvent.click(buttons[2]);
    expect(screen.getByText("Звучит как оправдание")).toBeInTheDocument();
    expect(screen.getByText("Попробуйте другой ответ.")).toBeInTheDocument();
  });
});

describe("LeadForm", () => {
  afterEach(() => vi.unstubAllGlobals());

  const fill = () => {
    fireEvent.change(screen.getByPlaceholderText("Как к вам обращаться"), { target: { value: "Тест" } });
    fireEvent.change(screen.getByPlaceholderText("name@company.kz"), { target: { value: "test@example.com" } });
    fireEvent.change(screen.getByPlaceholderText("Название и город"), { target: { value: "Колледж сервиса, Алматы" } });
  };

  it("shows success only after the API confirms", async () => {
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ ok: true }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    render(<MemoryRouter><LeadForm intent="education" /></MemoryRouter>);
    fill();
    fireEvent.click(screen.getByLabelText("Преподаватель"));
    fireEvent.click(screen.getByRole("button", { name: /Стать партнёром/ }));
    await waitFor(() => expect(screen.getByText("Заявка отправлена")).toBeInTheDocument());
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("/api/lead");
    expect(JSON.parse(String(init.body))).toMatchObject({ name: "Тест", email: "test@example.com", company: "Колледж сервиса, Алматы", role: "Преподаватель", intent: "education" });
  });

  it("offers the email when sending fails", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("", { status: 502 })));
    render(<MemoryRouter><LeadForm intent="employer" /></MemoryRouter>);
    fill();
    fireEvent.click(screen.getByRole("button", { name: /Обсудить пилот/ }));
    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("sales@guestra.org");
    expect(alert.querySelector("a")?.getAttribute("href")).toMatch(/^mailto:sales@guestra\.org/);
  });
});
