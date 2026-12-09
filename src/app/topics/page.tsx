import { articles } from "@/data/articles";
import { ArticleCard } from "@/components/article/ArticleCard";
import { Container } from "@/components/layout/Container";
import { Topic } from "@/types/article";

export const metadata = {
  title: "Темы — SOMNIA",
  description: "Исследуйте науку о сне по тематическим направлениям: фазы сна, сновидения, необычные явления и практические советы.",
};

// Конфигурация тем: названия, описания и порядок
const TOPICS_CONFIG: { name: Topic; description: string }[] = [
  {
    name: "Наука сна",
    description: "Физиология, фазы сна, нейробиология и то, как мозг восстанавливается ночью.",
  },
  {
    name: "Сновидения",
    description: "Природа снов, теории их возникновения, связь с памятью и эмоциями.",
  },
  {
    name: "Явления",
    description: "Сонный паралич, осознанные сновидения и другие загадки ночного разума.",
  },
  {
    name: "Советы",
    description: "Практические рекомендации по гигиене сна, режиму и улучшению качества отдыха.",
  },
];

export default function TopicsPage() {
  return (
    <main className="relative min-h-screen pt-24 pb-32 overflow-hidden">
      {/* Атмосферный космический фон */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[50vw] h-[50vw] rounded-full bg-purple-900/10 blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-1/4 right-0 w-[40vw] h-[40vw] rounded-full bg-blue-900/10 blur-[100px] mix-blend-screen" />
      </div>

      <Container className="relative z-10">
        {/* Заголовок страницы */}
        <div className="mb-16 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 tracking-tight">
            Исследуйте <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-300">темы</span>
          </h1>
          <p className="text-lg text-blue-100/60 leading-relaxed">
            Наш портал охватывает различные аспекты сна и сновидений. Выберите направление, которое вам наиболее интересно, и погрузитесь в изучение.
          </p>
        </div>

        {/* Список тем */}
        <div className="space-y-24">
          {TOPICS_CONFIG.map((topicConfig) => {
            // Фильтруем статьи по текущей теме
            const topicArticles = articles.filter((a) => a.topic === topicConfig.name);

            return (
              <section key={topicConfig.name} className="relative">
                {/* Заголовок секции темы */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6 mb-8">
                  <div className="max-w-2xl">
                    <h2 className="text-3xl font-display font-bold text-white mb-3">
                      {topicConfig.name}
                    </h2>
                    <p className="text-blue-100/60">
                      {topicConfig.description}
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <span className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-gray-300">
                      {topicArticles.length} {getArticleWord(topicArticles.length)}
                    </span>
                  </div>
                </div>

                {/* Сетка статей или заглушка */}
                {topicArticles.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {topicArticles.map((article) => (
                      <ArticleCard key={article.id} article={article} />
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-16 px-4 text-center rounded-3xl border border-dashed border-white/10 bg-white/[0.02]">
                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4">
                      <span className="text-2xl">✍️</span>
                    </div>
                    <h3 className="text-lg font-medium text-white mb-2">Материалы готовятся</h3>
                    <p className="text-sm text-gray-400 max-w-sm">
                      Мы активно работаем над этой темой. Совсем скоро здесь появятся новые научные статьи.
                    </p>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </Container>
    </main>
  );
}

// Вспомогательная функция для правильного склонения слова "статья"
function getArticleWord(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  
  if (mod100 >= 11 && mod100 <= 19) return "статей";
  if (mod10 === 1) return "статья";
  if (mod10 >= 2 && mod10 <= 4) return "статьи";
  return "статей";
}