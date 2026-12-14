import { Link } from "react-router-dom";
import { APP_URL, CONTACT_EMAIL } from "@/lib/site";
import { Logo } from "@/components/site/ui";

const columns = [
  { title: "Учиться и работать", links: [{ label: "Академия", href: "/academy" }, { label: "Работа", href: "/talent" }, { label: "Открыть приложение", href: APP_URL }] },
  { title: "Партнёрам", links: [{ label: "Отелям и ресторанам", href: "/employers" }, { label: "Колледжам и вузам", href: "/education" }] },
  { title: "Guestra", links: [{ label: "О нас", href: "/about" }, { label: "Политика конфиденциальности", href: "/privacy" }] },
];

export const Footer = () => (
  <footer className="bg-canvas pb-10 pt-20">
    <div className="wrap">
      <div className="grid gap-12 border-t border-black/10 pt-12 md:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-mute">Обучение и работа в гостеприимстве.</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="mt-4 inline-block text-[15px] font-medium underline-offset-4 hover:underline">
            {CONTACT_EMAIL}
          </a>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <p className="text-sm text-mute">{col.title}</p>
            <ul className="mt-4 grid gap-3">
              {col.links.map((link) => (
                <li key={link.href}>
                  {/^https?:/.test(link.href) ? (
                    <a href={link.href} className="text-[15px] font-medium hover:text-mute">
                      {link.label}
                    </a>
                  ) : (
                    <Link to={link.href} className="text-[15px] font-medium hover:text-mute">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-16 flex flex-col gap-2 text-[13px] text-mute sm:flex-row sm:items-center sm:justify-between">
        <p lang="en">Building the future of hospitality talent.</p>
        <p>© {new Date().getFullYear()} Guestra</p>
      </div>
    </div>
  </footer>
);
