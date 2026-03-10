import React from 'react';

const SUN_ICON = "sun.png";
const MOON_ICON = "moon.png";

class Header extends React.Component {
  render() {
    const { theme, onToggleTheme } = this.props;

    const iconSrc = theme === 'light' ? MOON_ICON : SUN_ICON;
    const altText = theme === 'light' ? 'Перейти на тёмную тему' : 'Перейти на светлую тему';

    return (
      <header className="header">
        <div className="logo">My App</div>
        
        <nav className="nav">
          <a href="#">Главная</a>
          <a href="#">О нас</a>
          <a href="#">Контакты</a>
        </nav>

        <button 
          className="theme-btn"
          onClick={onToggleTheme}
          title={altText}
          aria-label={altText}
        >
          <img 
            src={iconSrc}
            alt={altText}
            className="theme-icon"
            width="28"
            height="28"
          />
        </button>
      </header>
    );
  }
}

export default Header;