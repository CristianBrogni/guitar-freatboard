import React, { useEffect, useState } from "react";
import {
  SCALE_RULES,
  generateScale,
  CHROMATIC_NOTES,
} from "../utils/scaleRules";

export interface ScaleSelectorProps {
  selectedScale: string | null;
  selectedRoot: string | null;
  onScaleSelect: (scale: string | null, root: string | null) => void;
}

export const ScaleSelector: React.FC<ScaleSelectorProps> = ({
  selectedScale,
  selectedRoot,
  onScaleSelect,
}) => {
  const [tempRoot, setTempRoot] = useState<string | null>(selectedRoot);

  // Sincroniza tempRoot com selectedRoot vindo do pai (ex.: ao limpar seleção)
  useEffect(() => {
    setTempRoot(selectedRoot);
  }, [selectedRoot]);

  const handleRootSelect = (rootNote: string) => {
    setTempRoot(rootNote);
    // Se já tem uma escala selecionada, atualiza com a nova raiz
    if (selectedScale) {
      onScaleSelect(selectedScale, rootNote);
    }
  };

  const handleScaleSelect = (scaleKey: string) => {
    if (tempRoot) {
      onScaleSelect(scaleKey, tempRoot);
    }
  };

  const getScaleNotes = () => {
    if (!selectedScale || !selectedRoot) return [];
    try {
      return generateScale(selectedRoot, SCALE_RULES[selectedScale]);
    } catch (error) {
      console.error("Erro ao gerar escala:", error);
      return [];
    }
  };

  const scaleNotes = getScaleNotes();

  return (
    <div style={{ marginBottom: "16px" }}>
      <h3>Selecionar Escala:</h3>

      {/* Seletor de nota raiz */}
      <div style={{ marginBottom: "15px" }}>
        <h4 style={{ margin: "0 0 8px 0", fontSize: "16px" }}>
          1. Escolha a Nota Raiz:
        </h4>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {CHROMATIC_NOTES.map((note) => (
            <button
              key={note}
              onClick={() => handleRootSelect(note)}
              style={{
                padding: "10px 12px",
                border: "1px solid #ccc",
                borderRadius: "6px",
                backgroundColor: tempRoot === note ? "#007bff" : "#fff",
                color: tempRoot === note ? "#fff" : "#333",
                cursor: "pointer",
                fontSize: "16px",
                fontWeight: "bold",
              }}
            >
              {note}
            </button>
          ))}
        </div>
      </div>

      {/* Seletor de tipo de escala - sempre visível */}
      <div style={{ marginBottom: "15px" }}>
        <h4 style={{ margin: "0 0 8px 0", fontSize: "16px" }}>
          2. Escolha o Tipo de Escala:
        </h4>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {Object.entries(SCALE_RULES).map(([key, rule]) => (
            <button
              key={key}
              onClick={() => handleScaleSelect(key)}
              disabled={!tempRoot}
              style={{
                padding: "10px 12px",
                border: "1px solid #ccc",
                borderRadius: "6px",
                backgroundColor: selectedScale === key ? "#28a745" : "#fff",
                color:
                  selectedScale === key ? "#fff" : tempRoot ? "#333" : "#999",
                cursor: tempRoot ? "pointer" : "not-allowed",
                fontSize: "16px",
                opacity: tempRoot ? 1 : 0.6,
              }}
            >
              {rule.name}
            </button>
          ))}
        </div>
      </div>

      {/* Exibição das notas da escala */}
      {selectedScale && selectedRoot && scaleNotes.length > 0 && (
        <div
          style={{
            marginTop: "12px",
            padding: "12px",
            backgroundColor: "#f8f9fa",
            borderRadius: "8px",
            border: "1px solid #dee2e6",
          }}
        >
          <h4 style={{ margin: "0 0 8px 0", fontSize: "16px" }}>
            {selectedRoot} {SCALE_RULES[selectedScale].name}:
          </h4>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {scaleNotes.map((note, index) => (
              <span
                key={index}
                style={{
                  padding: "6px 10px",
                  backgroundColor: "#007bff",
                  color: "#fff",
                  borderRadius: "6px",
                  fontSize: "15px",
                  fontWeight: "bold",
                }}
              >
                {note}
              </span>
            ))}
          </div>
          <p style={{ margin: "8px 0 0 0", fontSize: "13px", color: "#666" }}>
            {SCALE_RULES[selectedScale].description}
          </p>
        </div>
      )}
    </div>
  );
};
