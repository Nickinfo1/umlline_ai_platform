// src/data.js
export const businessTypes = [
  {
    id: "intercom",
    name: "Домофонная компания",
    icon: "🏠",
    description: "Автоматизация взаимодействия с жильцами",
  },
  {
    id: "clinic",
    name: "Клиника",
    icon: "🏥",
    description: "Запись на приём и напоминания",
  },
  {
    id: "restaurant",
    name: "Ресторан",
    icon: "🍽️",
    description: "Бронирование и обратная связь",
  },
  {
    id: "ecommerce",
    name: "Интернет-магазин",
    icon: "🛒",
    description: "Поддержка клиентов и уведомления",
  },
  {
    id: "taxi",
    name: "Такси",
    icon: "🚕",
    description: "Вызов и поддержка поездок",
  },
];

export const templatesByBusiness = {
  intercom: [
    {
      id: "intercom-keys",
      title: "Оформление ключей",
      description:
        "Автоматический приём заявок на выдачу и дублирование ключей",
      icon: "🔑",
    },
    {
      id: "intercom-repair",
      title: "Прием заявок на ремонт",
      description:
        "Обработка заявок на неисправности домофона и подъездного оборудования",
      icon: "🔧",
    },
  ],
  clinic: [
    {
      id: "clinic-booking",
      title: "Запись на приём",
      description: "Автоматическая запись пациентов к врачам",
      icon: "📅",
    },
    {
      id: "clinic-reminder",
      title: "Напоминание о визите",
      description: "Голосовые напоминания за день до приёма",
      icon: "🔔",
    },
  ],
  restaurant: [
    {
      id: "restaurant-reserve",
      title: "Бронирование столиков",
      description: "Принимайте бронирования 24/7 без участия администратора",
      icon: "🪑",
    },
    {
      id: "restaurant-feedback",
      title: "Сбор отзывов",
      description: "Автоматический опрос гостей после визита",
      icon: "⭐",
    },
  ],
  ecommerce: [
    {
      id: "ecommerce-order-status",
      title: "Статус заказа",
      description: "Информирование о сборке, отправке и доставке",
      icon: "📦",
    },
    {
      id: "ecommerce-discount",
      title: "Персональные предложения",
      description: "Голосовые уведомления о скидках для постоянных клиентов",
      icon: "🎁",
    },
  ],
  taxi: [
    {
      id: "taxi-order",
      title: "Вызов такси",
      description: "Приём заказов через голосовой ассистент",
      icon: "📍",
    },
    {
      id: "taxi-rating",
      title: "Оценка поездки",
      description: "Автоматический запрос оценки после завершения поездки",
      icon: "📊",
    },
  ],
};

// === MOCK ДАННЫЕ ДЛЯ ЗАЯВОК И РАЗГОВОРОВ ===

export const mockRequests = [
  {
    id: "req-001",
    templateId: "intercom-keys",
    conversationId: "conv-001", // ← связь с разговором
    clientName: "Иван Петров",
    phone: "+7 (912) 345-67-89",
    status: "new",
    createdAt: "2024-05-10T10:23:00",
    details: "Нужен дубликат ключа для квартиры 45",
  },
  {
    id: "req-002",
    templateId: "intercom-repair",
    conversationId: "conv-002",
    clientName: "Анна Сидорова",
    phone: "+7 (921) 234-56-78",
    status: "in_progress",
    createdAt: "2024-05-11T14:05:00",
    details: "Не работает домофон на 3 этаже",
  },
  {
    id: "req-003",
    templateId: "clinic-booking",
    conversationId: null, // ← разговора нет
    clientName: "Михаил Козлов",
    phone: "+7 (905) 111-22-33",
    status: "completed",
    createdAt: "2024-05-09T09:15:00",
    details: "Запись к терапевту на 15 мая",
  },
];

export const mockConversations = [
  {
    id: "conv-001",
    templateId: "intercom-keys",
    clientName: "Иван Петров",
    phone: "+7 (912) 345-67-89",
    startTime: "2024-05-10T10:20:00",
    duration: 124, // секунды
    transcription:
      "Ассистент: Здравствуйте! Вы хотите оформить ключ? Клиент: Да, нужен дубликат для квартиры 45. Ассистент: Уточните, пожалуйста, подъезд. Клиент: Подъезд 2.",
    summary: "Клиент запросил дубликат ключа для квартиры 45, подъезд 2.",
    suggestions: "Добавить уточнение этажа автоматически.",
  },
  {
    id: "conv-002",
    templateId: "intercom-repair",
    clientName: "Анна Сидорова",
    phone: "+7 (921) 234-56-78",
    startTime: "2024-05-11T14:00:00",
    duration: 98,
    transcription:
      "Ассистент: Сообщите о проблеме с домофоном. Клиент: На 3 этаже не работает вызов. Ассистент: Благодарим за обращение!",
    summary: "Сообщение о неисправности домофона на 3 этаже.",
    suggestions: "Добавить вопрос: 'Как давно проблема?'",
  },
];

// Начальная схема для шаблона "Оформление ключей"
export const initialNodesIntercomKeys = [
  {
    id: "1",
    type: "input",
    data: { label: "Начало разговора" },
    position: { x: 250, y: 0 },
  },
  {
    id: "2",
    data: { label: 'Спросить: "Вам нужен дубликат или новый ключ?"' },
    position: { x: 250, y: 150 },
  },
  {
    id: "3",
    data: { label: 'Уточнить: "Укажите номер квартиры"' },
    position: { x: 250, y: 300 },
  },
  {
    id: "4",
    data: { label: "Сохранить заявку" },
    position: { x: 250, y: 450 },
  },
];

export const initialEdgesIntercomKeys = [
  { id: "e1-2", source: "1", target: "2", animated: false },
  { id: "e2-3", source: "2", target: "3", animated: false },
  { id: "e3-4", source: "3", target: "4", animated: false },
];
