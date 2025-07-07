import React from "react";
import { SCALE_RULES } from "../utils/scaleRules";
import type { ScaleRule } from "../utils/scaleRules";

export const ScaleRulesViewer: React.FC = () => {
  const formatIntervals = (intervals: number[]): string => {
    return intervals.map(interval => {
      switch (interval) {
        case 1: return "semitom";
        case 2: return "tom";
        case 3: return "tom-e-meio";
        default: return `${interval} semitons`;
      }
    }).join(" - ");
  };

  return (
    <div style={{ marginBottom: "20px", textAlign: "left" }}>
      <h3>Regras das Escalas:</h3>
      <div style={{ display: "grid", gap: "10px", maxWidth: "600px" }}>
        {Object.entries(SCALE_RULES).map(([key, rule]) => (
          <div
            key={key}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "12px",
              backgroundColor: "#f9f9f9"
            }}
          >
            <h4 style={{ margin: "0 0 8px 0", color: "#333" }}>
              {rule.name}
            </h4>
            <p style={{ margin: "0 0 8px 0", fontSize: "14px", color: "#666" }}>
              {rule.description}
            </p>
            <div style={{ fontSize: "13px", color: "#555" }}>
              <strong>Padrão:</strong> {formatIntervals(rule.intervals)}
            </div>
            <div style={{ fontSize: "13px", color: "#555", marginTop: "4px" }}>
              <strong>Intervalos:</strong> {rule.intervals.join(" - ")} semitons
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}; 