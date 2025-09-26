// src/utils/requestUtils.js
import { mockRequests } from "../data.js";
// Получить заявки из localStorage или mock-данных
export const getRequests = () => {
  const saved = localStorage.getItem("requests");
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error("Ошибка чтения заявок", e);
    }
  }
  // Инициализация
  localStorage.setItem("requests", JSON.stringify(mockRequests));
  return mockRequests;
};

// Обновить статус заявки
export const updateRequestStatus = (requestId, newStatus) => {
  const requests = getRequests();
  const updated = requests.map((req) =>
    req.id === requestId ? { ...req, status: newStatus } : req,
  );
  localStorage.setItem("requests", JSON.stringify(updated));
  return updated;
};
