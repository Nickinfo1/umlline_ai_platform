// src/pages/Templates.jsx
import { businessTemplates } from "../data.js";
import TemplateCard from "../components/TemplateCard.jsx";
import styles from "../styles/Templates.module.css";

export default function TemplatesPage() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Выберите шаблон голосового ассистента</h1>
      <p className={styles.subtitle}>
        Автоматизируйте рутинные процессы вашего бизнеса
      </p>
      <div className={styles.grid}>
        {businessTemplates.map((template) => (
          <TemplateCard key={template.id} template={template} />
        ))}
      </div>
    </div>
  );
}
