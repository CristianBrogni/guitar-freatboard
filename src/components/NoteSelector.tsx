import React from "react";
import { CHROMATIC_NOTES } from "../utils/scaleRules";

export interface NoteSelectorProps {
  selectedNote: string | null;
  onNoteSelect: (note: string) => void;
}

export const NoteSelector: React.FC<NoteSelectorProps> = ({
  selectedNote,
  onNoteSelect,
}) => {
  return (
    <div style={{ marginBottom: "16px" }}>
      <h3>Selecionar Nota:</h3>
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {CHROMATIC_NOTES.map((note) => (
          <label
            key={note}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "5px",
              cursor: "pointer",
              padding: "8px 12px",
              borderRadius: "6px",
              backgroundColor:
                selectedNote === note ? "#e0e0e0" : "transparent",
            }}
          >
            <input
              type="radio"
              name="noteSelector"
              value={note}
              checked={selectedNote === note}
              onChange={() => onNoteSelect(note)}
              style={{ cursor: "pointer" }}
            />
            <span style={{ fontWeight: "bold", fontSize: "16px" }}>{note}</span>
          </label>
        ))}
      </div>
    </div>
  );
};
