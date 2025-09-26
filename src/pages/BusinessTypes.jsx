// src/pages/BusinessTypes.jsx
import { businessTypes } from "../data.js";
import { Link } from "react-router-dom";
import styles from "../styles/BusinessTypes.module.css";

export default function BusinessTypes() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Выберите тип вашего бизнеса</h1>
      <p className={styles.subtitle}>
        Мы подберём подходящих голосовых ассистентов
      </p>
      <div className={styles.grid}>
        {businessTypes.map((business) => (
          <Link
            key={business.id}
            to={`/business/${business.id}`}
            className={styles.card}
          >
            <div className={styles.icon}>{business.icon}</div>
            <h3>{business.name}</h3>
            <p>{business.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
