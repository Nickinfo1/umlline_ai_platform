// src/pages/FlowEditor.jsx
import { useState, useCallback } from "react";
import ReactFlow, {
  Controls,
  Background,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  Panel,
} from "reactflow";
import "reactflow/dist/style.css";
import CustomNode from "../components/CustomNode";
import { initialNodesIntercomKeys, initialEdgesIntercomKeys } from "../data.js";
import styles from "../styles/FlowEditor.module.css";

const nodeTypes = {
  custom: CustomNode,
};

export default function FlowEditor() {
  const [nodes, setNodes, onNodesChange] = useNodesState(
    initialNodesIntercomKeys,
  );
  const [edges, setEdges, onEdgesChange] = useEdgesState(
    initialEdgesIntercomKeys,
  );

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges],
  );

  const addBlock = () => {
    const id = `${Date.now()}`;
    const newNode = {
      id,
      type: "custom",
      data: { label: "Новый блок" },
      position: { x: Math.random() * 400 + 100, y: Math.random() * 400 + 100 },
    };
    setNodes((nds) => nds.concat(newNode));
  };

  const saveFlow = () => {
    const flowData = { nodes, edges };
    localStorage.setItem("flow-intercom-keys", JSON.stringify(flowData));
    alert("Сценарий сохранён!");
  };

  return (
    <div className={styles.editorContainer}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
        proOptions={{ hideAttribution: true }}
      >
        <Background />
        <Controls />
        <MiniMap />

        <Panel position="top-left">
          <div className={styles.toolbox}>
            <h3>Блоки</h3>
            <button onClick={addBlock}>➕ Добавить блок</button>
            <button onClick={() => setNodes([]) || setEdges([])}>
              🗑️ Очистить всё
            </button>
          </div>
        </Panel>

        <Panel position="top-right">
          <button className={styles.saveBtn} onClick={saveFlow}>
            Сохранить сценарий
          </button>
        </Panel>
      </ReactFlow>
    </div>
  );
}
