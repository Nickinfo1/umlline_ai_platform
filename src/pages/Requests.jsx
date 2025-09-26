// src/pages/Requests.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getRequests, updateRequestStatus } from "../utils/requestUtils.js";
import { findTemplateByIds } from "../utils.js";
import styles from "../styles/Requests.module.css";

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

export default function Requests() {
  const [requests, setRequests] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setRequests(getRequests());
  }, []);

  const handleStatusChange = (requestId, newStatus) => {
    const updated = updateRequestStatus(requestId, newStatus);
    setRequests(updated);
  };

  const formatDate = (isoString) => {
    return new Date(isoString).toLocaleDateString("ru-RU");
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Заявки от клиентов</h1>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Клиент</th>
              <th>Телефон</th>
              <th>Шаблон</th>
              <th>Дата</th>
              <th>Статус</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((req) => {
              const template = findTemplateByIds(req.templateId);
              return (
                <tr
                  key={req.id}
                  onClick={() => navigate(`/request/${req.id}`)}
                  className={styles.clickableRow}
                >
                  <td>{req.clientName}</td>
                  <td>{req.phone}</td>
                  <td>{template?.title || "—"}</td>
                  <td>{formatDate(req.createdAt)}</td>
                  <td>
                    <span
                      className={styles.status}
                      style={{ color: statusColors[req.status] }}
                    >
                      {statusLabels[req.status]}
                    </span>
                  </td>
                  <td>
                    <select
                      value={req.status}
                      onChange={(e) => {
                        e.stopPropagation(); // ← предотвращает переход при клике на select
                        handleStatusChange(req.id, e.target.value);
                      }}
                      className={styles.statusSelect}
                    >
                      <option value="new">Новая</option>
                      <option value="in_progress">В работе</option>
                      <option value="completed">Завершена</option>
                      <option value="canceled">Отменена</option>
                    </select>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
