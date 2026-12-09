import { articles } from "@/data/articles";
import { ArticleCard } from "@/components/article/ArticleCard";
import { Container } from "@/components/layout/Container";

export const metadata = {
  title: "Библиотека статей — SOMNIA",
  description: "Все материалы о сне, сновидениях и нейронауке.",
};

export default function ArticlesLibraryPage() {
  return (
    <main className="relative min-h-screen pt-24 pb-32">
      {/* Космический фон для страницы библиотеки */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[40vw] h-[40vw] rounded-full bg-purple-900/10 blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-1/4 right-0 w-[30vw] h-[30vw] rounded-full bg-blue-900/10 blur-[100px] mix-blend-screen" />
      </div>

      <Container className="relative z-10">
        <div className="mb-16 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 tracking-tight">
            Библиотека <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-300">знаний</span>
          </h1>
          <p className="text-lg text-blue-100/60 leading-relaxed">
            Полный архив наших исследований и статей. От научных фактов о фазах сна до загадочных явлений, с которыми сталкивается каждый.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </Container>
    </main>
  );
}