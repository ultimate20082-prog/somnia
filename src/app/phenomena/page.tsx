import { Container } from "@/components/layout/Container";
import Link from "next/link";

export default function PhenomenaPage() {
  return (
    <main className="min-h-screen pt-32 pb-24">
      <Container className="text-center max-w-2xl">
        <h1 className="text-4xl font-display font-bold text-white mb-6">
          Мир явлений
        </h1>
        <p className="text-lg text-blue-100/60 mb-8">
          Раздел находится в разработке. Скоро здесь появятся материалы о сонном параличе, осознанных сновидениях и других загадках сна.
        </p>
        <Link
          href="/topics"
          className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium transition-all"
        >
          Перейти к темам
        </Link>
      </Container>
    </main>
  );
}