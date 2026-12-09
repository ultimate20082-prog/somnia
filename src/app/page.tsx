import { FeaturedArticles } from "@/components/sections/FeaturedArticles";
import Link from "next/link";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      {/* --- КОСМИЧЕСКИЙ ФОН (Туманности) --- */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Фиолетовая туманность */}
        <div className="absolute -top-[20%] -left-[10%] w-[50vw] h-[50vw] rounded-full bg-purple-900/20 blur-[120px] mix-blend-screen" />
        {/* Голубая туманность */}
        <div className="absolute top-[10%] -right-[10%] w-[40vw] h-[40vw] rounded-full bg-blue-900/20 blur-[100px] mix-blend-screen" />
        {/* Звездная пыль (мелкие точки через box-shadow) */}
        <div className="absolute top-20 left-1/4 w-1 h-1 bg-white rounded-full shadow-[0_0_10px_2px_rgba(255,255,255,0.8)] opacity-50" />
        <div className="absolute top-40 right-1/3 w-1.5 h-1.5 bg-purple-300 rounded-full shadow-[0_0_15px_3px_rgba(168,85,247,0.6)] opacity-70" />
        <div className="absolute top-80 left-[15%] w-0.5 h-0.5 bg-blue-200 rounded-full shadow-[0_0_8px_1px_rgba(191,219,254,0.8)] opacity-60" />
      </div>

      {/* --- HERO СЕКЦИЯ --- */}
      <section className="relative z-10 pt-32 pb-24 md:pt-48 md:pb-32 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
            <span className="text-sm font-medium text-purple-200">
              Научно-популярный портал
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-extrabold text-white mb-8 tracking-tight drop-shadow-2xl">
            Погрузись в мир <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-300">
              сновидений
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-blue-100/70 max-w-2xl mx-auto mb-12 font-light">
            Исследуй тайны ночного разума. Мы переводим сложные научные данные о сне, фазах и явлениях на понятный язык.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/articles" 
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-purple-600 hover:bg-purple-500 text-white font-medium transition-all duration-300 shadow-[0_0_30px_rgba(124,92,255,0.3)] hover:shadow-[0_0_40px_rgba(124,92,255,0.6)] hover:-translate-y-1"
            >
              Начать чтение
            </Link>
            <Link 
              href="/calculator" 
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium transition-all duration-300 backdrop-blur-sm hover:-translate-y-1"
            >
              Рассчитать циклы сна
            </Link>
          </div>
        </div>
      </section>

      {/* --- СЕКЦИЯ СТАТЕЙ --- */}
      <div className="relative z-10">
        <FeaturedArticles />
      </div>
    </main>
  );
}