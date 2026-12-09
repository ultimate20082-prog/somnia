import Link from "next/link";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-black/40 py-10 mt-auto">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="font-display font-bold text-xl text-white tracking-wide">
              SOMNIA
            </span>
            <p className="text-sm text-gray-400 text-center md:text-left">
              Научно-популярный портал о сне и сновидениях.
            </p>
          </div>

          {/* Добавил flex-wrap и gap-6, чтобы ссылки не слипались */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
            <Link href="/about" className="hover:text-white transition-colors">О проекте</Link>
            <Link href="/contacts" className="hover:text-white transition-colors">Контакты</Link>
            <Link href="/privacy" className="hover:text-white transition-colors">Политика конфиденциальности</Link>
          </div>

        </div>
      </Container>
    </footer>
  );
}