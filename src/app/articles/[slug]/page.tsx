import { notFound } from "next/navigation";
import Link from "next/link";
import { articles } from "@/data/articles";
import { Container } from "@/components/layout/Container";
import { ArticleBlock } from "@/types/article";

export const instant = false;

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

// Отдельный компонент для рендера одного блока
function BlockRenderer({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "paragraph":
      return (
        <p className="text-lg text-blue-100/80 leading-relaxed mb-6">
          {block.text}
        </p>
      );
    
    case "heading":
      return (
        <h2 className="text-2xl md:text-3xl font-display font-bold text-white mt-12 mb-6">
          {block.text}
        </h2>
      );
    
    case "list":
      return (
        <ul className="space-y-3 mb-8 pl-2">
          {block.items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3 text-lg text-blue-100/80 leading-relaxed">
              <span className="mt-1.5 flex-shrink-0 w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    
    case "callout":
      // Разные стили для разных типов блоков
      const styles = {
        fact: "border-purple-500/30 bg-purple-500/10 shadow-[0_0_20px_rgba(124,92,255,0.1)]",
        warning: "border-amber-500/30 bg-amber-500/10 shadow-[0_0_20px_rgba(245,158,11,0.1)]",
        info: "border-blue-500/30 bg-blue-500/10 shadow-[0_0_20px_rgba(59,130,246,0.1)]",
      };
      const defaultStyle = styles[block.variant || "info"];
      
      return (
        <div className={`my-8 p-6 md:p-8 rounded-2xl border ${defaultStyle} backdrop-blur-sm`}>
          {block.title && (
            <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              {block.variant === "fact" && "💡"}
              {block.variant === "warning" && "⚠️"}
              {block.variant === "info" && "ℹ️"}
              {block.title}
            </h4>
          )}
          <p className="text-blue-100/90 leading-relaxed">
            {block.text}
          </p>
        </div>
      );
      
    default:
      return null;
  }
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
        
        {/* Кнопка возврата */}
        <Link 
          href="/articles" 
          className="inline-flex items-center text-sm font-medium text-blue-100/50 hover:text-white transition-colors mb-12 group"
        >
          <span className="mr-2 group-hover:-translate-x-1 transition-transform">←</span>
          Назад в библиотеку
        </Link>

        <article>
          {/* Шапка статьи */}
          <header className="mb-12 border-b border-white/10 pb-8">
            <div className="flex flex-wrap items-center gap-4 mb-6">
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

          {/* Описание (лид) */}
          <p className="text-xl md:text-2xl text-blue-100/90 leading-relaxed mb-10 font-light border-l-4 border-purple-500/50 pl-6">
            {article.description}
          </p>

          {/* Контент статьи */}
          <div className="text-gray-300">
            {article.content.map((block, index) => (
              <BlockRenderer key={index} block={block} />
            ))}
          </div>
        </article>

      </Container>
    </main>
  );
}