import { articles } from "@/data/articles";

export default function Home() {
  return (
    <div className="pt-20 pb-10 px-4 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-6">Главная страница</h1>
      
      <div className="space-y-4">
        <h2 className="text-xl text-gray-400 mb-4">Тестовый вывод статей:</h2>
        {articles.map((article) => (
          <div key={article.id} className="p-4 border border-gray-700 rounded-lg bg-black/20">
            <h3 className="text-xl font-bold text-purple-400">{article.title}</h3>
            <p className="text-sm text-gray-500 mb-2">
              Тема: {article.topic} | {article.readTime} мин.
            </p>
            <p className="text-gray-300">{article.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}