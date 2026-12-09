import { articles } from "@/data/articles";
import { ArticleCard } from "@/components/article/ArticleCard";
import { Container } from "@/components/layout/Container";

export function FeaturedArticles() {
  // Берем первые 3 статьи для блока популярного
  const featuredArticles = articles.slice(0, 3);

  return (
    <section className="py-24 relative">
      {/* Мягкое свечение под секцией */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-64 bg-blue-900/10 blur-[100px] pointer-events-none" />
      
      <Container className="relative z-10">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/5 pb-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-3">
              Популярные материалы
            </h2>
            <p className="text-blue-100/50 text-lg">
              Самое интересное из мира нейробиологии сна
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </Container>
    </section>
  );
}