import Link from "next/link";

const topics = [
  { 
    name: "Наука сна", 
    slug: "science", 
    desc: "Физиология, фазы и нейробиология ночного отдыха.",
    color: "from-blue-500/20 to-cyan-500/20",
    border: "group-hover:border-blue-500/50"
  },
  { 
    name: "Сновидения", 
    slug: "dreams", 
    desc: "Природа снов, теории и связь с нашей памятью.",
    color: "from-purple-500/20 to-pink-500/20",
    border: "group-hover:border-purple-500/50"
  },
  { 
    name: "Явления", 
    slug: "phenomena", 
    desc: "Сонный паралич, осознанные сны и другие загадки.",
    color: "from-indigo-500/20 to-purple-500/20",
    border: "group-hover:border-indigo-500/50"
  },
  { 
    name: "Советы", 
    slug: "tips", 
    desc: "Практические рекомендации по гигиене и качеству сна.",
    color: "from-emerald-500/20 to-teal-500/20",
    border: "group-hover:border-emerald-500/50"
  },
];

export function TopicsGrid() {
  return (
    <section className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-3">
            Темы для исследования
          </h2>
          <p className="text-blue-100/50 text-lg">
            Выбери направление, которое тебе интересно
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {topics.map((topic) => (
            <Link
              key={topic.slug}
              href={`/topics`} // Ведем на общую страницу тем
              className={`group relative overflow-hidden rounded-3xl p-8 border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-500 ${topic.border}`}
            >
              {/* Фоновый градиент при наведении */}
              <div className={`absolute inset-0 bg-gradient-to-br ${topic.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10 flex flex-col h-full">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-white transition-colors">
                  {topic.name}
                </h3>
                <p className="text-blue-100/60 leading-relaxed max-w-md">
                  {topic.desc}
                </p>
                
                <div className="mt-8 flex items-center text-sm font-medium text-purple-400 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                  Исследовать тему <span className="ml-2">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}