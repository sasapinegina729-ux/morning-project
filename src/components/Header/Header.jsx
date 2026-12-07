import { NavLink } from 'react-router-dom';
import './Header.css';

export default function Header() {
  const navItems = [
    { path: '/', label: 'Добро пожаловать' },
    { path: '/catalog', label: 'Каталог' },
    { path: '/workshops', label: 'Мастерская' },
    { path: '/stories', label: 'Истории' },
    { path: '/about', label: 'О бренде' },
    { path: '/order', label: 'Заказ' },
  ];

  return (
    <div className="header-wrapper">
      <header className="header container">
        <div className="header__logo">
          <span className="logo-text">MORNING</span>
        </div>
        <nav className="header__nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <button className="btn-primary">Подробнее</button>
      </header>
    </div>
  );
}