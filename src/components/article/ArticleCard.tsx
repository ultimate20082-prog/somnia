import Link from "next/link";
import { Article } from "@/types/article";

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="flex flex-col gap-3 p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors">
      <div className="flex items-center gap-3 text-sm text-gray-400">
        <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 font-medium">
          {article.topic}
        </span>
        <span>{article.readTime} мин чтения</span>
      </div>

      <Link href={`/articles/${article.slug}`} className="group">
        <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">
          {article.title}
        </h3>
      </Link>

      <p className="text-gray-300 line-clamp-3">
        {article.description}
      </p>

      <div className="mt-auto pt-4">
        <time className="text-sm text-gray-500">
          {new Date(article.date).toLocaleDateString("ru-RU", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </time>
      </div>
    </article>
  );
}