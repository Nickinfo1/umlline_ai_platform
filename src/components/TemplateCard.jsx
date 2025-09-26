// src/components/TemplateCard.jsx
import { useState, useEffect } from "react";
import styles from "../styles/TemplateCard.module.css";

import { Link } from "react-router-dom";
export default function TemplateCard({ template }) {
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const connected = JSON.parse(
      localStorage.getItem("connectedTemplates") || "[]",
    );
    setIsConnected(connected.includes(template.id));
  }, [template.id]);

  const handleConnect = () => {
    const connected = JSON.parse(
      localStorage.getItem("connectedTemplates") || "[]",
    );
    if (!connected.includes(template.id)) {
      connected.push(template.id);
      localStorage.setItem("connectedTemplates", JSON.stringify(connected));
      setIsConnected(true);
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.icon}>{template.icon}</div>
      <h3 className={styles.title}>{template.title}</h3>
      <p className={styles.description}>{template.description}</p>
      <Link to={`/flow/${template.id}`} className={styles.editBtn}>
        Открыть конструктор
      </Link>
      <button
        className={`${styles.selectBtn} ${isConnected ? styles.connected : ""}`}
        onClick={handleConnect}
        disabled={isConnected}
      >
        {isConnected ? "Подключено ✅" : "Подключить шаблон"}
      </button>
    </div>
  );
}
