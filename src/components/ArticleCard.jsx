import { useState } from "react";

export default function ArticleCard({ article, featured = false }) {
  const [imageError, setImageError] = useState(false);

  const heroImage = article.heroImage;
  const hasImage = heroImage && heroImage.url && !imageError;

  const categoryStyles = {
    "Aktualno": "bg-blue-100 text-blue-800",
    "Kultura": "bg-purple-100 text-purple-800",
    "Zabava": "bg-pink-100 text-pink-800",
    "Šport": "bg-green-100 text-green-800",
    "Weekend": "bg-amber-100 text-amber-800",
    "Dogodki": "bg-indigo-100 text-indigo-800",
    "Kolesarstvo": "bg-emerald-100 text-emerald-800",
    "Dediščina": "bg-amber-100 text-amber-800",
    "Sezonsko": "bg-sky-100 text-sky-800",
    "Gore & traili": "bg-lime-100 text-lime-800",
    "Gourmet": "bg-rose-100 text-rose-800",
    "Vodniki": "bg-teal-100 text-teal-800",
  };

  const categoryClass = categoryStyles[article.category] || "bg-gray-100 text-gray-800";

  const formatDate = (dateStr) => {
    try {
      return new Date(dateStr).toLocaleDateString('sl-SI', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
    } catch {
      return dateStr;
    }
  };

  if (featured) {
    return (
      <article className="group relative flex flex-col md:flex-row min-h-[340px] bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
        <div className="relative w-full md:w-2/5 min-h-[200px] md:min-h-0 flex-shrink-0 overflow-hidden">
          {hasImage ? (
            <img
              src={heroImage.url}
              alt={heroImage.alt || article.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              onError={() => setImageError(true)}
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-green-100 to-amber-100 flex items-center justify-center">
              <span className="text-6xl font-serif text-green-300 opacity-50">{article.title.charAt(0)}</span>
            </div>
          )}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
            <span className={`inline-block px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full ${categoryClass}`}>
              {article.category}
            </span>
          </div>
        </div>
        <div className="p-6 md:p-8 flex flex-col justify-between flex-1 min-w-0">
          <div>
            <time className="text-sm text-gray-500" dateTime={article.createdAt}>
              {formatDate(article.createdAt)}
            </time>
            <h2 className="mt-2 text-2xl md:text-3xl font-serif font-bold leading-tight group-hover:text-green-700 transition-colors line-clamp-2">
              {article.title}
            </h2>
            <p className="mt-3 text-gray-600 leading-relaxed line-clamp-3 text-base">
              {article.excerpt}
            </p>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700">{article.author}</span>
            </div>
            <a
              href={`/?article=${article.id}`}
              className="text-sm font-semibold text-green-700 hover:text-green-900 transition-colors flex items-center gap-1"
            >
              Preberi več
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group relative flex flex-col min-h-[280px] bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      <div className="relative h-40 md:h-48 flex-shrink-0 overflow-hidden">
        {hasImage ? (
          <img
            src={heroImage.url}
            alt={heroImage.alt || article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={() => setImageError(true)}
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-green-100 to-amber-100 flex items-center justify-center">
            <span className="text-4xl font-serif text-green-300 opacity-50">{article.title.charAt(0)}</span>
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
          <span className={`inline-block px-2 py-1 text-xs font-bold uppercase tracking-wider rounded-full ${categoryClass}`}>
            {article.category}
          </span>
        </div>
      </div>
      <div className="p-4 md:p-5 flex flex-col justify-between flex-1 min-w-0">
        <div>
          <time className="text-xs text-gray-500" dateTime={article.createdAt}>
            {formatDate(article.createdAt)}
          </time>
          <h3 className="mt-1.5 text-lg md:text-xl font-serif font-bold leading-snug group-hover:text-green-700 transition-colors line-clamp-2">
            {article.title}
          </h3>
          <p className="mt-2 text-gray-600 leading-relaxed line-clamp-2 text-sm">
            {article.excerpt}
          </p>
        </div>
        <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
          <span className="text-xs font-medium text-gray-700">{article.author}</span>
          <a
            href={`/?article=${article.id}`}
            className="text-xs font-semibold text-green-700 hover:text-green-900 transition-colors flex items-center gap-1"
          >
            Preberi
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </article>
  );
}