// src/components/CustomNode.jsx
import { useState } from "react";
import { Handle, Position } from "reactflow";
import styles from "../styles/FlowEditor.module.css";

export default function CustomNode({ data, isConnectable }) {
  const [label, setLabel] = useState(data.label);

  const handleChange = (e) => {
    setLabel(e.target.value);
    // Обновляем данные узла (в реальном приложении — через onNodesChange)
    if (data.onChange) {
      data.onChange(label);
    }
  };

  return (
    <div className={styles.node}>
      <Handle
        type="target"
        position={Position.Top}
        isConnectable={isConnectable}
      />
      <div className={styles.nodeContent}>
        <textarea
          value={label}
          onChange={handleChange}
          className={styles.nodeTextarea}
          rows="3"
        />
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        isConnectable={isConnectable}
      />
    </div>
  );
}
