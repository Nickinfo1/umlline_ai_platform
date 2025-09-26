// src/components/Header.jsx
import styles from "../styles/Header.module.css";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <Link to="/">Умлайн - Платформа</Link>
      </div>
      <nav className={styles.nav}>
        <Link to="/">Шаблоны</Link>
        <Link to="/dashboard">Кабинет</Link>
        <Link to="/requests">Заявки</Link>
        <Link to="/conversations">Разговоры</Link>
      </nav>
    </header>
  );
}
