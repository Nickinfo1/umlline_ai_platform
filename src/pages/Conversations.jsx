// src/pages/Conversations.jsx
import { mockConversations } from "../data.js";
import { findTemplateByIds } from "../utils.js";
import styles from "../styles/Conversations.module.css";

export default function Conversations() {
  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleString("ru-RU", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins} мин ${secs} сек`;
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Разговоры с клиентами</h1>
      <div className={styles.conversationsList}>
        {mockConversations.map((conv) => {
          const template = findTemplateByIds(conv.templateId);
          return (
            <div key={conv.id} className={styles.conversationCard}>
              <div className={styles.header}>
                <div>
                  <h3>{template?.title || "Неизвестный шаблон"}</h3>
                  <p className={styles.clientInfo}>
                    {conv.clientName} • {conv.phone}
                  </p>
                </div>
                <div className={styles.meta}>
                  <span>{formatDate(conv.startTime)}</span>
                  <span className={styles.duration}>
                    {formatDuration(conv.duration)}
                  </span>
                </div>
              </div>

              <div className={styles.transcription}>
                <h4>Транскрипция:</h4>
                <p>{conv.transcription}</p>
              </div>

              <div className={styles.summary}>
                <h4>Краткое резюме:</h4>
                <p>{conv.summary}</p>
              </div>

              <div className={styles.suggestions}>
                <h4>Рекомендации:</h4>
                <p>{conv.suggestions}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
