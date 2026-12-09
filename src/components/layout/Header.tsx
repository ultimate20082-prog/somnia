import Link from "next/link";
import { Container } from "./Container";

const navItems = [
  { label: "Статьи", href: "/articles" },
  { label: "Темы", href: "/topics" },
  { label: "Явления", href: "/phenomena" },
  { label: "Калькулятор", href: "/calculator" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/50 backdrop-blur-md">
      <Container>
        <div className="flex h-16 items-center justify-between">
          
          {/* Логотип */}
          <Link href="/" className="font-bold text-xl tracking-wider text-white">
            SOMNIA
          </Link>

          {/* Навигация (десктоп) */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-gray-400 hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Кнопка (десктоп) */}
          <div className="hidden md:block">
            <Link
              href="/subscribe"
              className="rounded-full bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-500 transition-colors"
            >
              Подписаться
            </Link>
          </div>

          {/* Кнопка меню (мобилки) - пока просто визуальная заглушка */}
          <button className="md:hidden text-white" aria-label="Открыть меню">
            Меню
          </button>
        </div>
      </Container>
    </header>
  );
}