import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { type RootState, type AppDispatch } from '../store';
import { fetchArticleById } from '../store/articles/articlesThunks';
import Header from '../components/Header/Header';
import './ArticleDetailsPage.scss';

function ArticleDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { selected, isLoading, error } = useSelector((state: RootState) => state.articles);
  const [searchQuery, setSearchQuery] = useState('');
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (id) {
      dispatch(fetchArticleById(Number(id)));
    }
  }, [dispatch, id]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  if (isLoading) return <div className="loading">Загрузка статьи...</div>;
  if (error) return <div className="error">Ошибка: {error}</div>;

  if (!selected && !isLoading) {
    return (
      <div className="container">
        <Header
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          onSearchSubmit={handleSearchSubmit}
          showTitle={false}
        />
        <div className="notFound">
          <p>Блог не найден</p>
          <Link to="/">На главную</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <Header
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        onSearchSubmit={handleSearchSubmit}
        showTitle={false}
      />

      <div className="container-details__page">
        <h1 className="title">{selected?.title}</h1>

        <div className="article-meta">
          <span className="author">{selected?.news_site || 'Автор неизвестен'}</span>
          <span className="date">
            {selected?.published_at ? new Date(selected.published_at).toLocaleDateString() : 'Дата неизвестна'}
          </span>
        </div>

        {selected?.image_url && !imageError ? (
          <img
            src={selected.image_url}
            alt={selected.title}
            className="image"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="image-placeholder">📷</div>
        )}

        <p className="summary">{selected?.summary || 'Информация недоступна'}</p>

        <a
          href={selected?.url}
          className="backButton"
          target="_blank"
          rel="noopener noreferrer"
        >
          Go to site
        </a>
      </div>
    </div>
  );
}

export default ArticleDetailsPage;