import React from "react";
import {
  findScalePositions,
  findNotePositions,
  getFretboardCoordinates,
} from "../utils/fretboardNotes";

const NUM_STRINGS = 6;
const NUM_FRETS = 12;
const STRING_SPACING = 30;
const FRET_SPACING = 60;
const WIDTH = FRET_SPACING * NUM_FRETS + 60;
const HEIGHT = STRING_SPACING * (NUM_STRINGS - 1) + 60;

// Trastes com marcador (bolinha)
const MARKED_FRETS = [3, 5, 7, 9, 12];

export interface FretboardProps {
  selectedNotes?: string[];
  scaleNotes?: string[];
}

export const Fretboard: React.FC<FretboardProps> = ({
  selectedNotes = [],
  scaleNotes = [],
}) => {
  // Encontrar posições das notas selecionadas
  const selectedNotePositions = selectedNotes.flatMap((note) =>
    findNotePositions(note, NUM_FRETS)
  );

  // Encontrar posições das notas da escala
  const scaleNotePositions =
    scaleNotes.length > 0 ? findScalePositions(scaleNotes, NUM_FRETS) : [];

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMid meet"
      style={{
        width: "100%",
        height: "auto",
        display: "block",
        background: "#8B4513",
        maxWidth: "100%",
      }}
    >
      {/* Área do braço da guitarra */}
      <rect
        x={30}
        y={30}
        width={WIDTH - 60}
        height={HEIGHT - 60}
        fill="#D2B48C"
        stroke="#654321"
        strokeWidth={2}
      />

      {/* Cordas */}
      {Array.from({ length: NUM_STRINGS }, (_, i) => {
        const y = 30 + i * STRING_SPACING;
        return (
          <line
            key={`string-${i}`}
            x1={30}
            y1={y}
            x2={WIDTH - 30}
            y2={y}
            stroke="black"
            strokeWidth={2}
          />
        );
      })}

      {/* Trastes */}
      {Array.from({ length: NUM_FRETS + 1 }, (_, i) => {
        const x = 30 + i * FRET_SPACING;
        return (
          <line
            key={`fret-${i}`}
            x1={x}
            y1={30}
            x2={x}
            y2={HEIGHT - 30}
            stroke="gray"
            strokeWidth={2}
          />
        );
      })}

      {/* Marcadores de traste */}
      {MARKED_FRETS.map((fret) => {
        const x = 30 + fret * FRET_SPACING - FRET_SPACING / 2;
        if (fret === 12) {
          // Dois marcadores no traste 12
          return (
            <>
              <circle
                key={`marker-${fret}-1`}
                cx={x}
                cy={HEIGHT / 2 - 10}
                r={6}
                fill="gray"
                opacity={0.5}
              />
              <circle
                key={`marker-${fret}-2`}
                cx={x}
                cy={HEIGHT / 2 + 10}
                r={6}
                fill="gray"
                opacity={0.5}
              />
            </>
          );
        }
        return (
          <circle
            key={`marker-${fret}`}
            cx={x}
            cy={HEIGHT / 2}
            r={6}
            fill="gray"
            opacity={0.5}
          />
        );
      })}

      {/* Notas da escala (círculos azuis) */}
      {scaleNotePositions.map((pos, index) => {
        const coords = getFretboardCoordinates(pos.string, pos.fret);
        return (
          <g key={`scale-${index}`}>
            <circle
              cx={coords.x}
              cy={coords.y}
              r={12}
              fill="#007bff"
              opacity={0.7}
            />
            <text
              x={coords.x}
              y={coords.y + 4}
              textAnchor="middle"
              fontSize="10"
              fill="white"
              fontWeight="bold"
            >
              {pos.note}
            </text>
          </g>
        );
      })}

      {/* Notas selecionadas individualmente (círculos vermelhos) */}
      {selectedNotePositions.map((pos, index) => {
        const coords = getFretboardCoordinates(pos.string, pos.fret);
        return (
          <g key={`selected-${index}`}>
            <circle
              cx={coords.x}
              cy={coords.y}
              r={12}
              fill="#dc3545"
              opacity={0.8}
            />
            <text
              x={coords.x}
              y={coords.y + 4}
              textAnchor="middle"
              fontSize="10"
              fill="white"
              fontWeight="bold"
            >
              {pos.note}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
