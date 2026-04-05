import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import BackToFoyer from '../components/BackToFoyer';
import { fetchArticles, Article } from '../../lib/content';

const filters = ['ALL', 'P1', 'P2', 'P3', 'P4', 'VOC'];

export default function Articles() {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [articlesData, setArticlesData] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadArticles() {
      const data = await fetchArticles();
      setArticlesData(data);
      setIsLoading(false);
    }
    loadArticles();
  }, []);

  const filteredArticles =
    activeFilter === 'ALL'
      ? articlesData
      : articlesData.filter((article) => article.pillar === activeFilter);

  return (
    <>
      <BackToFoyer />
      <div className="min-h-screen py-20 px-6 pt-24">
        <div className="max-w-4xl mx-auto">
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-display text-[clamp(3rem,8vw,6rem)] text-bean pressed-ink mb-4">
              The Archive
            </h1>
            <div className="h-[1px] bg-cognac mb-12" />
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex gap-6 mb-12"
          >
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className="relative font-system text-[0.65rem] text-bean-muted hover:text-cognac transition-colors"
              >
                {filter}
                {activeFilter === filter && (
                  <motion.div
                    layoutId="filter-underline"
                    className="absolute -bottom-1 left-0 right-0 h-[1px] bg-cognac"
                    transition={{ duration: 0.3 }}
                  />
                )}
              </button>
            ))}
          </motion.div>

          {/* Articles list */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-0"
          >
            {isLoading ? (
               <div className="py-12 mt-4 text-center text-bean-muted font-system text-[0.65rem] tracking-widest uppercase animate-pulse">
                 Synchronizing Archive...
               </div>
            ) : (
                filteredArticles.map((article, index) => (
                  <ArticleRow key={article.id} article={article} index={index} />
                ))
            )}
          </motion.div>

          {/* Load more */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-12 text-center"
          >
            <button className="font-display text-cognac hover:underline">
              Load more →
            </button>
          </motion.div>
        </div>
      </div>
    </>
  );
}

function ArticleRow({ article, index }: any) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      to={`/articles/${article.slug}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        className={`py-6 border-b border-bean transition-all duration-150 ${
          isHovered ? 'bg-parchment-3' : 'bg-transparent'
        }`}
      >
        <div className="flex items-center gap-4 flex-wrap">
          {/* Pillar badge */}
          <span className="font-system text-[0.65rem] bg-cognac-light text-cognac px-3 py-1 rounded-sm">
            {article.pillar}
          </span>

          {/* Title */}
          <h3
            className={`font-display text-[1.4rem] flex-1 transition-colors ${
              isHovered ? 'text-cognac' : 'text-bean'
            }`}
          >
            {article.title}
          </h3>

          {/* Date and read time */}
          <div className="flex gap-3 font-body text-[0.8rem] text-bean-muted">
            <span>{new Date(article.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
            <span>·</span>
            <span>{article.read_time_mins} min loop</span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}