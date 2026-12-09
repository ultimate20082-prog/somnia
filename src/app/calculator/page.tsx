"use client";

import { useState, useEffect } from "react";
import { Container } from "@/components/layout/Container";

const CYCLE_OPTIONS = [3, 4, 5, 6];

function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} мин`;
  if (m === 0) return `${h} ч`;
  return `${h} ч ${m} мин`;
}

export default function CalculatorPage() {
  const [mode, setMode] = useState<"wake" | "sleep">("wake");
  const [time, setTime] = useState("07:00");
  const [results, setResults] = useState<{ cycles: number; time: string; duration: string }[]>([]);

  const calculateTime = (isWake: boolean, inputTime: string) => {
    if (!inputTime) return;
    
    const [hours, minutes] = inputTime.split(":").map(Number);
    const date = new Date();
    date.setHours(hours, minutes, 0, 0);

    const fallAsleepMinutes = 15;
    const avgCycleMinutes = 90;

    const newResults = CYCLE_OPTIONS.map((cycles) => {
      const totalMinutes = (cycles * avgCycleMinutes) + fallAsleepMinutes;
      const offsetMs = (isWake ? -totalMinutes : totalMinutes) * 60 * 1000;
        
      const resultDate = new Date(date.getTime() + offsetMs);
      
      const resultHours = resultDate.getHours().toString().padStart(2, "0");
      const resultMinutes = resultDate.getMinutes().toString().padStart(2, "0");

      return {
        cycles,
        time: `${resultHours}:${resultMinutes}`,
        duration: formatDuration(totalMinutes),
      };
    });

    setResults(newResults);
  };

  useEffect(() => {
    calculateTime(mode === "wake", time);
  }, [mode, time]);

  return (
    <main className="relative min-h-screen pt-24 pb-32 overflow-hidden">
      {/* Космический фон */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] rounded-full bg-purple-900/10 blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-0 right-0 w-[30vw] h-[30vw] rounded-full bg-blue-900/10 blur-[100px] mix-blend-screen" />
      </div>

      <Container className="relative z-10 max-w-3xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            Калькулятор сна
          </h1>
          <p className="text-lg text-blue-100/60">
            Рассчитайте оптимальное время, чтобы просыпаться в конце цикла сна.
          </p>
        </div>

        {/* Переключатель режимов */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1 rounded-full bg-white/5 border border-white/10">
            <button
              onClick={() => setMode("wake")}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                mode === "wake" ? "bg-purple-600 text-white shadow-lg" : "text-gray-400 hover:text-white"
              }`}
            >
              Я хочу проснуться в...
            </button>
            <button
              onClick={() => setMode("sleep")}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                mode === "sleep" ? "bg-purple-600 text-white shadow-lg" : "text-gray-400 hover:text-white"
              }`}
            >
              Я ложусь спать в...
            </button>
          </div>
        </div>

        {/* Ввод времени */}
        <div className="flex flex-col items-center mb-16">
          <label className="text-sm text-gray-400 mb-2 uppercase tracking-wider font-medium">
            {mode === "wake" ? "Время пробуждения" : "Время отхода ко сну"}
          </label>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="text-5xl md:text-6xl font-display font-bold text-white bg-transparent border-b-2 border-purple-500/50 focus:border-purple-400 outline-none text-center pb-2 [color-scheme:dark]"
          />
        </div>

        {/* Результаты */}
        <div>
          <h2 className="text-xl font-medium text-white mb-6 text-center">
            {mode === "wake" ? "Рекомендуемое время отхода ко сну:" : "Рекомендуемое время пробуждения:"}
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {results.map((result) => (
              <div 
                key={result.cycles}
                className="flex flex-col p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:bg-white/[0.05] transition-colors group cursor-default"
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-3xl font-bold text-purple-300 group-hover:text-purple-200 transition-colors">
                    {result.time}
                  </span>
                  <span className="text-xs px-2 py-1 rounded-full bg-purple-500/20 text-purple-300 font-medium">
                    {result.cycles} циклов
                  </span>
                </div>
                <span className="text-sm text-gray-400">
                  Время в постели: <span className="text-gray-300">{result.duration}</span>
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Дисклеймер */}
        <div className="mt-12 p-6 rounded-2xl border border-blue-500/20 bg-blue-500/5 backdrop-blur-sm">
          <h3 className="text-sm font-bold text-blue-300 mb-2 flex items-center gap-2">
            <span className="text-lg">ℹ️</span> Важно учитывать
          </h3>
          <ul className="text-sm text-blue-100/70 space-y-2 list-disc pl-5">
            <li>Расчеты основаны на <strong>средней</strong> длительности цикла сна — 90 минут (плюс 15 минут на засыпание).</li>
            <li>В реальности продолжительность цикла может варьироваться <strong>от 70 до 110 минут</strong> в зависимости от индивидуальных особенностей и стадии сна.</li>
            <li>Калькулятор дает ориентировочные значения. Чтобы точно определить свои циклы, лучше всего прислушиваться к самочувствию или использовать трекеры сна.</li>
          </ul>
        </div>

        {/* Справочная информация */}
        <div className="mt-16 pt-12 border-t border-white/10">
          <h2 className="text-2xl font-display font-bold text-white mb-8">
            Сколько нужно спать?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Карточка 1 */}
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10">
              <h3 className="text-lg font-bold text-purple-300 mb-3">Норма для взрослых</h3>
              <p className="text-sm text-blue-100/70 leading-relaxed">
                Большинству взрослых людей рекомендуется спать <strong>7–9 часов</strong> в сутки. 
                Это примерно <strong>5–6 полных циклов</strong> по 90 минут. 
                Регулярный сон менее 7 часов может накапливать «долг сна» и влиять на когнитивные функции.
              </p>
            </div>

            {/* Карточка 2 */}
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10">
              <h3 className="text-lg font-bold text-purple-300 mb-3">Минимум для восстановления</h3>
              <p className="text-sm text-blue-100/70 leading-relaxed">
                Если нет возможности выспаться полноценно, постарайтесь проспать хотя бы <strong>3 полных цикла (около 4.5 часов)</strong>. 
                Это позволит пройти базовые стадии глубокого сна, необходимые для физического восстановления. 
                Сон менее 3 часов считается сильным недосыпом.
              </p>
            </div>
          </div>

          {/* Блок экстренной помощи */}
          <div className="mt-8 p-6 md:p-8 rounded-3xl border border-purple-500/30 bg-purple-900/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 blur-3xl rounded-full" />
            
            <h3 className="text-xl font-bold text-white mb-4 relative z-10 flex items-center gap-2">
              <span>☕</span> Что делать, если времени на сон почти нет?
            </h3>
            <p className="text-sm text-blue-100/80 mb-4 relative z-10">
              Если вам удалось поспать всего час или меньше, и вам нужно срочно взбодриться, помните: 
              даже короткий сон лучше, чем его полное отсутствие. Вот несколько советов:
            </p>
            
            <ul className="space-y-3 relative z-10">
              {[
                "Умойтесь холодной водой и сделайте легкую разминку — это запустит кровообращение.",
                "Выпейте стакан воды. Обезвоживание усиливает усталость.",
                "Используйте яркий свет (выйдите на улицу или включите лампу) — это подавит выработку мелатонина.",
                "Кофеин работает примерно через 20–30 минут. Если вы выпьете чашку кофе и сразу вздремнете на 15 минут («кофейный сон»), вы проснетесь максимально бодрым.",
                "Не пытайтесь компенсировать нехватку сна огромным количеством сахара или энергетиков — это приведет к резкому скачку и падению энергии."
              ].map((tip, index) => (
                <li key={index} className="flex items-start gap-3 text-sm text-blue-100/70">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-purple-500/30 flex items-center justify-center text-xs font-bold text-purple-200 mt-0.5">
                    {index + 1}
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </main>
  );
}