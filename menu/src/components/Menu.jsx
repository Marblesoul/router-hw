import { NavLink } from 'react-router-dom';

const items = [
  { to: '/', label: 'Главная', end: true },
  { to: '/drift', label: 'Дрифт-такси' },
  { to: '/timeattack', label: 'Time Attack' },
  { to: '/forza', label: 'Forza Karting' },
];

function getClassName({ isActive }) {
  return isActive ? 'menu__item menu__item-active' : 'menu__item';
}

export default function Menu() {
  return (
    <nav className="menu">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          className={getClassName}
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}
