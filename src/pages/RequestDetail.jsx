// src/pages/RequestDetail.jsx
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getRequests, updateRequestStatus } from "../utils/requestUtils.js";
import { findTemplateByIds, findConversationById } from "../utils.js";
import styles from "../styles/RequestDetail.module.css";

const statusLabels = {
  new: "Новая",
  in_progress: "В работе",
  completed: "Завершена",
  canceled: "Отменена",
};

const statusColors = {
  new: "#3b82f6",
  in_progress: "#f59e0b",
  completed: "#10b981",
  canceled: "#ef4444",
};

export default function RequestDetail() {
  const { requestId } = useParams();
  const navigate = useNavigate();
  const [request, setRequest] = useState(null);
  const [conversation, setConversation] = useState(null);

  useEffect(() => {
    const allRequests = getRequests();
    const req = allRequests.find((r) => r.id === requestId);
    if (!req) {
      navigate("/requests");
      return;
    }
    setRequest(req);
    if (req.conversationId) {
      setConversation(findConversationById(req.conversationId));
    }
  }, [requestId, navigate]);

  const handleStatusChange = (newStatus) => {
    const updated = updateRequestStatus(requestId, newStatus);
    const updatedReq = updated.find((r) => r.id === requestId);
    setRequest(updatedReq);
  };

  if (!request) {
    return <div className={styles.loading}>Загрузка...</div>;
  }

  const template = findTemplateByIds(request.templateId);
  const formatDate = (isoString) => new Date(isoString).toLocaleString("ru-RU");
  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins} мин ${secs} сек`;
  };

  return (
    <div className={styles.container}>
      <button className={styles.backBtn} onClick={() => navigate("/requests")}>
        ← Назад к заявкам
      </button>

      <div className={styles.header}>
        <h1>Заявка #{request.id}</h1>
        <div className={styles.statusWrapper}>
          <span>Статус:</span>
          <select
            value={request.status}
            onChange={(e) => handleStatusChange(e.target.value)}
            className={styles.statusSelect}
            style={{ color: statusColors[request.status] }}
          >
            <option value="new">Новая</option>
            <option value="in_progress">В работе</option>
            <option value="completed">Завершена</option>
            <option value="canceled">Отменена</option>
          </select>
        </div>
      </div>

      <div className={styles.infoGrid}>
        <div className={styles.infoCard}>
          <h3>Информация о клиенте</h3>
          <p>
            <strong>ФИО:</strong> {request.clientName}
          </p>
          <p>
            <strong>Телефон:</strong> {request.phone}
          </p>
          <p>
            <strong>Дата заявки:</strong> {formatDate(request.createdAt)}
          </p>
        </div>

        <div className={styles.infoCard}>
          <h3>Информация о заявке</h3>
          <p>
            <strong>Шаблон:</strong> {template?.title || "—"}
          </p>
          <p>
            <strong>Статус:</strong>{" "}
            <span style={{ color: statusColors[request.status] }}>
              {statusLabels[request.status]}
            </span>
          </p>
          <p>
            <strong>Детали:</strong> {request.details}
          </p>
        </div>
      </div>

      {/* Разговор */}
      <div className={styles.conversationSection}>
        <h2>Разговор с клиентом</h2>
        {conversation ? (
          <div className={styles.conversationCard}>
            <div className={styles.convHeader}>
              <span>{formatDate(conversation.startTime)}</span>
              <span className={styles.duration}>
                {formatDuration(conversation.duration)}
              </span>
            </div>
            <div className={styles.transcription}>
              <h4>Транскрипция:</h4>
              <p>{conversation.transcription}</p>
            </div>
            <div className={styles.summary}>
              <h4>Резюме:</h4>
              <p>{conversation.summary}</p>
            </div>
            <div className={styles.suggestions}>
              <h4>Рекомендации:</h4>
              <p>{conversation.suggestions}</p>
            </div>
          </div>
        ) : (
          <p className={styles.noConversation}>
            Разговор не найден или не записан.
          </p>
        )}
      </div>
    </div>
  );
}
