import { Link, useNavigate } from 'react-router-dom';
import './Header.scss';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSearchSubmit: (e: React.FormEvent) => void;
  onLogoClick?: () => void;
  showTitle?: boolean;
}

const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onLogoClick,
  showTitle = true
}) => {
  const navigate = useNavigate();

  const handleLogoClick = () => {
    if (onLogoClick) {
      onLogoClick();
    }
    navigate('/');
  };

  return (
    <div className="page-header">
      <div className="header-top">
        <div className="logo-container">
          <img src="/img/Union.svg" alt="Logo" className="logo-image" />
          <Link
            to="/"
            className="logo-link"
            onClick={handleLogoClick}
          >
            <span className="logo">MetaBlog</span>
          </Link>
        </div>

        <form className="search-form" onSubmit={onSearchSubmit}>
          <input
            className="search-input"
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <button type="submit" className="search-button">🔍</button>
        </form>
      </div>

      {showTitle && <h1 className="title-blog">News Blog</h1>}
    </div>
  );
};

export default Header;