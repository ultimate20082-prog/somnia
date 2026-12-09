import { notFound } from "next/navigation";
import Link from "next/link";
import { articles } from "@/data/articles";
import { Container } from "@/components/layout/Container";

// Отключаем статическую генерацию, чтобы Next.js не ругался на await params
export const instant = false;

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <main className="relative min-h-screen pt-12 pb-32">
      <Container className="max-w-3xl relative z-10">
        
        <Link 
          href="/articles" 
          className="inline-flex items-center text-sm font-medium text-blue-100/50 hover:text-white transition-colors mb-12 group"
        >
          <span className="mr-2 group-hover:-translate-x-1 transition-transform">←</span>
          Назад в библиотеку
        </Link>

        <article>
          <header className="mb-12 border-b border-white/10 pb-8">
            <div className="flex items-center gap-4 mb-6">
              <span className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm font-medium">
                {article.topic}
              </span>
              <span className="text-sm text-gray-500">{article.readTime} мин чтения</span>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-display font-bold text-white mb-6 leading-tight drop-shadow-lg">
              {article.title}
            </h1>
            
            <time className="text-sm text-gray-400">
              Опубликовано: {new Date(article.date).toLocaleDateString("ru-RU", {
                day: "numeric", month: "long", year: "numeric"
              })}
            </time>
          </header>

          <div className="prose prose-invert prose-lg max-w-none">
            <p className="text-xl text-blue-100/80 leading-relaxed mb-8 font-light">
              {article.description}
            </p>
            
            <div className="text-gray-300 leading-loose space-y-6">
              <p>{article.content}</p>
              
              <p className="italic text-gray-500 border-l-2 border-purple-500/50 pl-4">
                (Полный текст статьи находится в разработке. Вы можете добавить его в файл src/data/articles.ts в поле content)
              </p>
            </div>
          </div>
        </article>

      </Container>
    </main>
  );
}