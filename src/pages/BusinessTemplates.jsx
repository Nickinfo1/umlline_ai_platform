// src/pages/BusinessTemplates.jsx
import { useParams } from "react-router-dom";
import { businessTypes, templatesByBusiness } from "../data.js";
import TemplateCard from "../components/TemplateCard.jsx";
import styles from "../styles/BusinessTemplates.module.css";

export default function BusinessTemplates() {
  const { businessId } = useParams();
  const business = businessTypes.find((b) => b.id === businessId);
  const templates = templatesByBusiness[businessId] || [];

  if (!business) {
    return (
      <div className={styles.notFound}>
        <h2>Бизнес не найден</h2>
        <a href="/">Вернуться на главную</a>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.businessInfo}>
          <span className={styles.icon}>{business.icon}</span>
          <div>
            <h1>{business.name}</h1>
            <p>{business.description}</p>
          </div>
        </div>
        <button
          className={styles.backBtn}
          onClick={() => window.history.back()}
        >
          ← Назад
        </button>
      </div>

      <div className={styles.templatesGrid}>
        {templates.length === 0 ? (
          <p className={styles.noTemplates}>
            Для этого бизнеса пока нет шаблонов.
          </p>
        ) : (
          templates.map((template) => (
            <TemplateCard key={template.id} template={template} />
          ))
        )}
      </div>
    </div>
  );
}
