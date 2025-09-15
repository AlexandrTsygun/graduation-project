import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { type RootState, type AppDispatch } from '../store';
import { fetchArticles, fetchMoreArticles } from '../store/articles/articlesThunks';
import ArticleCard from '../components/ArticleCard/ArticleCard';
import Header from '../components/Header/Header';
import './ArticlesListPage.scss';

function ArticlesListPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { list, isLoading, error, count, next, previous } = useSelector((state: RootState) => state.articles);
  const [searchParams, setSearchParams] = useSearchParams();

  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [sortBy, setSortBy] = useState('newest');
  const [updateFilter, setUpdateFilter] = useState('all');
  const itemsPerPage = 9;

  const ordering = sortBy === 'newest' ? '-published_at' : 'published_at';

  useEffect(() => {
    const offset = (currentPage - 1) * itemsPerPage;

    dispatch(fetchArticles({
      limit: itemsPerPage,
      offset,
      ordering,
      search: searchQuery || undefined,
      updatedSince: updateFilter !== 'all' ? updateFilter : undefined
    }));
  }, [dispatch, currentPage, ordering, searchQuery, updateFilter]);

  useEffect(() => {
    const search = searchParams.get('search');
    if (search) {
      setSearchQuery(search);
      setCurrentPage(1);
    }
  }, [searchParams]);

  const handleLogoClick = () => {
    setSearchQuery('');
    setSearchParams({});
    setCurrentPage(1);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
    if (searchQuery.trim()) {
      setSearchParams({ search: searchQuery.trim() });
    } else {
      setSearchParams({});
    }
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value);
    setCurrentPage(1);
  };

  const handleUpdateFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setUpdateFilter(e.target.value);
    setCurrentPage(1);
  };

  const nextPage = () => {
    if (next) {
      dispatch(fetchMoreArticles(next));
      setCurrentPage(prev => prev + 1);
    }
  };

  const prevPage = () => {
    if (previous) {
      dispatch(fetchMoreArticles(previous));
      setCurrentPage(prev => prev - 1);
    }
  };

  const totalPages = Math.ceil(count / itemsPerPage);

  return (
    <div className="container">
      <Header
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        onSearchSubmit={handleSearchSubmit}
        onLogoClick={handleLogoClick}
      />

      <div className="filters">
        <div className="filter-group">
          <select value={sortBy} onChange={handleSortChange}>
            <option value="newest">Сначала новые</option>
            <option value="oldest">Сначала старые</option>
          </select>
        </div>

        <div className="filter-group">
          <select value={updateFilter} onChange={handleUpdateFilterChange}>
            <option value="recent">Недавно обновленные</option>
            <option value="old">Давно обновленные</option>
          </select>
        </div>
      </div>

      {isLoading && <div className="loading">Загрузка...</div>}

      {!isLoading && list.length === 0 && searchQuery && (
        <div className="no-results">
          <p>По запросу "{searchQuery}" ничего не найдено</p>
        </div>
      )}

      {!isLoading && list.length === 0 && !searchQuery && (
        <div className="no-results">
          <p>Статьи не найдены</p>
        </div>
      )}

      {!isLoading && list.length > 0 && (
        <>
          <div className="grid">
            {list.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>

          {count > itemsPerPage && (
            <div className="pagination">
              <button onClick={prevPage} disabled={!previous || isLoading}>
                {isLoading ? 'Загрузка...' : 'Назад'}
              </button>
              <span> {currentPage} из {totalPages}</span>
              <button onClick={nextPage} disabled={!next || isLoading}>
                {isLoading ? 'Загрузка...' : 'Вперед'}
              </button>
            </div>
          )}
        </>
      )}

      {error && <div className="error">Ошибка: {error}</div>}
    </div>
  );
}

export default ArticlesListPage;