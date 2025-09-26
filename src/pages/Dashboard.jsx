// src/pages/Dashboard.jsx
import { useState, useEffect } from "react";
import { findTemplateByIds } from "../utils.js";
import { templatesByBusiness } from "../data.js";
import styles from "../styles/Dashboard.module.css";

export default function Dashboard() {
  const [connectedTemplateIds, setConnectedTemplateIds] = useState([]);

  useEffect(() => {
    // Загружаем подключённые шаблоны из localStorage
    const saved = localStorage.getItem("connectedTemplates");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setConnectedTemplateIds(parsed);
        }
      } catch (e) {
        console.error("Ошибка чтения connectedTemplates из localStorage", e);
        setConnectedTemplateIds([]);
      }
    }
  }, []);

  // Получаем полные объекты шаблонов по их ID
  const connectedTemplates = connectedTemplateIds
    .map((id) => findTemplateByIds(id))
    .filter((template) => template !== null); // убираем null

  const stats = {
    balance: 2450,
    usedMinutes: 1280,
    remainingMinutes: 720,
    totalMinutes: 2000,
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Личный кабинет</h1>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <h3>Депозит</h3>
          <p className={styles.balance}>{stats.balance} ₽</p>
          <button className={styles.topUpBtn}>Пополнить</button>
        </div>

        <div className={styles.statCard}>
          <h3>Потрачено минут</h3>
          <p className={styles.used}>
            {stats.usedMinutes} / {stats.totalMinutes}
          </p>
          <div className={styles.progressBar}>
            <div
              className={styles.progressFill}
              style={{
                width: `${Math.min(100, (stats.usedMinutes / stats.totalMinutes) * 100)}%`,
              }}
            ></div>
          </div>
        </div>

        <div className={styles.statCard}>
          <h3>Осталось минут</h3>
          <p className={styles.remaining}>{stats.remainingMinutes}</p>
        </div>
      </div>

      {/* Подключённые шаблоны */}
      <div className={styles.connectedSection}>
        <h2>Подключённые шаблоны</h2>
        {connectedTemplates.length === 0 ? (
          <p className={styles.noTemplates}>
            Вы ещё не подключили ни одного шаблона.
          </p>
        ) : (
          <div className={styles.connectedList}>
            {connectedTemplates.map((template) => (
              <div key={template.id} className={styles.connectedItem}>
                <span className={styles.connectedIcon}>{template.icon}</span>
                <div>
                  <strong>{template.title}</strong>
                  <p>{template.description}</p>
                </div>
                <button
                  className={styles.disconnectBtn}
                  onClick={() => {
                    const connected = JSON.parse(
                      localStorage.getItem("connectedTemplates") || "[]",
                    );
                    const updated = connected.filter(
                      (id) => id !== template.id,
                    );
                    localStorage.setItem(
                      "connectedTemplates",
                      JSON.stringify(updated),
                    );
                    setConnectedTemplateIds(updated);
                  }}
                >
                  Отключить
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
