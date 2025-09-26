// src/utils.js

import { templatesByBusiness, mockConversations } from "./data.js";
/**
 * Находит шаблон по уникальному ID в любой категории бизнеса
 */
export const findTemplateByIds = (id) => {
  if (!id) return null;
  for (const businessId in templatesByBusiness) {
    const template = templatesByBusiness[businessId].find((t) => t.id === id);
    if (template) return template;
  }
  return null;
};

export const findConversationById = (id) => {
  if (!id) return null;
  return mockConversations.find((c) => c.id === id) || null;
};
