import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Отключаем иконку разработчика Next.js
  devIndicators: false, 
  
  // Твои текущие настройки (оставляем их, чтобы ничего не сломалось)
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;